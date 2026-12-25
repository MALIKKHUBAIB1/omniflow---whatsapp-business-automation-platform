# OmniFlow Backend (separate API, MongoDB)

Express + Mongoose REST API for the OmniFlow WhatsApp Business Automation platform.

## Setup

```bash
cd backend
cp .env.example .env   # set MONGODB_URI to your real MongoDB
npm install
npm run dev            # http://localhost:4000
```

Requires a running MongoDB. Local default: `mongodb://127.0.0.1:27017/omniflow`.
For Atlas, set `MONGODB_URI=mongodb+srv://<user>:<pass>@<cluster>/omniflow`.

## Auth + multi-tenancy

Every business's data is isolated by `businessId`. All resource routes except
`/api/workspaces`, `/api/tenants`, `/api/audit-logs` require a JWT:

```
Authorization: Bearer <token>
```

- `POST /api/auth/signup` — `{ businessName, name, email, password }` →
  creates business + first admin user, returns `{ token, business, user }`
- `POST /api/auth/login` — `{ email, password }` → `{ token, user }`
- `GET /api/auth/me` — current user + business (requires token)

`businessId` is taken from the token — clients cannot set or override it,
and cross-business reads return 404.

## Endpoints

Health: `GET /health`

All resources follow `GET /api/<resource>`, `GET /api/<resource>/:id`,
`POST /api/<resource>`, `PATCH /api/<resource>/:id`, `DELETE /api/<resource>/:id`
with `?search=&page=&limit=&sort=` + exact-match filters on list:

- `/api/contacts` — CRM contacts
- `/api/conversations` — inbox conversations
- `/api/messages` — all messages
- `/api/conversations/:id/messages` — nested list/send for one conversation
- `/api/agents` — team members
- `/api/campaigns`, `/api/templates` — broadcasts + WhatsApp templates
- `/api/flow-nodes`, `/api/flow-connections` — chatbot builder graph
- `/api/products` — catalog
- `/api/integrations`, `/api/workspaces`, `/api/tenants`
- `/api/audit-logs`, `/api/quick-replies`
- `/api/ai-agent` — one config per business (`GET` + `PATCH`)
- `/api/bot-flows` — chatbot flows + `POST /:id/toggle`
- `/api/knowledge-base` — AI training docs/FAQs/URLs
- `/api/business` — own business (`GET`/`PATCH`), `POST /connect-whatsapp`, `POST /integrations/:type/connect`

Messaging extras:

- `POST /api/conversations/:id/reply` — `{ text }`, sends via WhatsApp Cloud API
- `POST /api/conversations/:id/suggest-reply` — AI Copilot suggestions (heuristic until Claude wired)
- `POST /api/conversations/:id/notes` — private agent notes
- `POST /api/contacts/import` — bulk `{ contacts: [...] }`
- `POST /api/contacts/:id/tags` — `{ add: [], remove: [] }`
- `POST /api/campaigns/:id/send` + `GET /api/campaigns/:id/stats`
- `POST /api/catalog/sync/:source` (stub until provider pull built)
- `GET /api/analytics/overview`, `GET /api/analytics/agents`

Webhooks (Meta Cloud API):

- `GET /webhooks/whatsapp` — verification handshake (`WHATSAPP_VERIFY_TOKEN`)
- `POST /webhooks/whatsapp` — inbound messages (upsert contact/conversation,
  bot-flow match → auto-reply, else route to human) + delivery status callbacks

Without Meta credentials all sends are stubbed and logged, so the full
pipeline is testable end to end before connecting a real number.

Frontend uses `NEXT_PUBLIC_API_URL=http://localhost:4000` (see `src/lib/api.ts`).
