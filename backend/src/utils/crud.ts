import { Router } from 'express';
import type { Model } from 'mongoose';
import type { Request, Response } from 'express';
import { requireAuth } from '../auth.js';
import type { AuthPayload } from '../auth.js';

const asyncHandler =
  (fn: (req: Request, res: Response) => Promise<unknown>) =>
  (req: Request, res: Response, next: (err?: unknown) => void) => {
    fn(req, res).catch(next);
  };

export interface CrudOptions {
  /** fields allowed for ?search= match (case-insensitive regex) */
  searchFields?: string[];
  /** default sort, e.g. '-createdAt' */
  defaultSort?: string;
  /**
   * When true, every operation requires a JWT and is automatically
   * scoped to the caller's businessId (multi-tenancy). Creates
   * force-set businessId from the token — clients cannot spoof it.
   */
  businessScoped?: boolean;
}

function authOf(req: Request): AuthPayload | undefined {
  return (req as unknown as { auth?: AuthPayload }).auth;
}

function scopeFilter(req: Request, scoped: boolean): Record<string, unknown> {
  if (!scoped) return {};
  const businessId = authOf(req)?.businessId;
  // Users without a business see nothing (super-admin flows use unscoped routes)
  return { businessId: businessId ?? null };
}

/**
 * Builds a standard REST router for a Mongoose model:
 * GET / -> list (?search, ?page, ?limit, ?sort, plus exact-match filters)
 * GET /:id, POST /, PATCH /:id, DELETE /:id
 */
export function createCrudRouter(Model: Model<any>, options: CrudOptions = {}) {
  const router = Router();
  const scoped = !!options.businessScoped;
  if (scoped) router.use(requireAuth);

  router.get(
    '/',
    asyncHandler(async (req, res) => {
      const page = Math.max(1, Number(req.query.page ?? 1));
      const limit = Math.min(100, Math.max(1, Number(req.query.limit ?? 20)));
      const sort = String(req.query.sort ?? options.defaultSort ?? '-createdAt');
      const search = String(req.query.search ?? '').trim();

      const filter: Record<string, unknown> = { ...scopeFilter(req, scoped) };
      // exact-match filters for any other query param (businessId cannot be overridden)
      for (const [key, value] of Object.entries(req.query)) {
        if (['page', 'limit', 'sort', 'search', 'businessId'].includes(key)) continue;
        if (typeof value === 'string' && value !== '') filter[key] = value;
      }
      if (search && options.searchFields?.length) {
        filter.$or = options.searchFields.map((f) => ({
          [f]: { $regex: search, $options: 'i' },
        }));
      }

      const [items, total] = await Promise.all([
        Model.find(filter).sort(sort).skip((page - 1) * limit).limit(limit),
        Model.countDocuments(filter),
      ]);
      res.json({ data: items, page, limit, total });
    }),
  );

  router.get(
    '/:id',
    asyncHandler(async (req, res) => {
      const item = scoped
        ? await Model.findOne({ _id: req.params.id, ...scopeFilter(req, true) })
        : await Model.findById(req.params.id);
      if (!item) {
        res.status(404).json({ error: 'Not found' });
        return;
      }
      res.json({ data: item });
    }),
  );

  router.post(
    '/',
    asyncHandler(async (req, res) => {
      const item = await Model.create({ ...(req.body ?? {}), ...scopeFilter(req, scoped) });
      res.status(201).json({ data: item });
    }),
  );

  router.patch(
    '/:id',
    asyncHandler(async (req, res) => {
      const body = { ...(req.body ?? {}) };
      delete (body as Record<string, unknown>).businessId; // immutable via API
      const item = scoped
        ? await Model.findOneAndUpdate(
            { _id: req.params.id, ...scopeFilter(req, true) },
            body,
            { new: true, runValidators: true },
          )
        : await Model.findByIdAndUpdate(req.params.id, body, {
            new: true,
            runValidators: true,
          });
      if (!item) {
        res.status(404).json({ error: 'Not found' });
        return;
      }
      res.json({ data: item });
    }),
  );

  router.delete(
    '/:id',
    asyncHandler(async (req, res) => {
      const item = scoped
        ? await Model.findOneAndDelete({ _id: req.params.id, ...scopeFilter(req, true) })
        : await Model.findByIdAndDelete(req.params.id);
      if (!item) {
        res.status(404).json({ error: 'Not found' });
        return;
      }
      res.json({ data: { id: req.params.id } });
    }),
  );

  return router;
}
