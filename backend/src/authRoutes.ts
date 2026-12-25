import { Router } from 'express';
import { Business, User } from './models.js';
import { hashPassword, verifyPassword, signToken, requireAuth } from './auth.js';
import type { AuthPayload } from './auth.js';

export const authRouter = Router();

function safeUser(user: {
  _id: unknown;
  businessId?: unknown;
  name: string;
  email: string;
  role: string;
}) {
  return {
    id: String(user._id),
    businessId: user.businessId ? String(user.businessId) : null,
    name: user.name,
    email: user.email,
    role: user.role,
  };
}

/**
 * POST /api/auth/signup — create a business + its first admin user.
 * Body: { businessName, name, email, password }
 */
authRouter.post('/signup', async (req, res, next) => {
  try {
    const { businessName, name, email, password } = req.body ?? {};
    if (!businessName || !name || !email || !password) {
      res.status(400).json({ error: 'businessName, name, email, password are required' });
      return;
    }
    if (String(password).length < 8) {
      res.status(400).json({ error: 'Password must be at least 8 characters' });
      return;
    }
    const normalizedEmail = String(email).toLowerCase().trim();
    if (await User.findOne({ email: normalizedEmail })) {
      res.status(409).json({ error: 'Email already registered' });
      return;
    }
    const business = await Business.create({ name: String(businessName), plan: 'free' });
    const user = await User.create({
      businessId: business._id,
      name: String(name),
      email: normalizedEmail,
      passwordHash: await hashPassword(String(password)),
      role: 'admin',
    });
    const token = signToken({
      sub: String(user._id),
      businessId: String(business._id),
      role: 'admin',
    });
    res.status(201).json({ data: { token, business, user: safeUser(user) } });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/auth/login — Body: { email, password }
 */
authRouter.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body ?? {};
    if (!email || !password) {
      res.status(400).json({ error: 'email and password are required' });
      return;
    }
    const user = await User.findOne({ email: String(email).toLowerCase().trim() });
    if (!user || !(await verifyPassword(String(password), user.passwordHash))) {
      res.status(401).json({ error: 'Invalid email or password' });
      return;
    }
    const businessId = user.businessId ? String(user.businessId) : null;
    const token = signToken({ sub: String(user._id), businessId, role: user.role });
    res.json({ data: { token, user: safeUser(user) } });
  } catch (err) {
    next(err);
  }
});

/** GET /api/auth/me — current user + business (requires token) */
authRouter.get('/me', requireAuth, async (req, res, next) => {
  try {
    const auth = (req as unknown as { auth: AuthPayload }).auth;
    const user = await User.findById(auth.sub);
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }
    const business = user.businessId ? await Business.findById(user.businessId) : null;
    res.json({ data: { user: safeUser(user), business } });
  } catch (err) {
    next(err);
  }
});
