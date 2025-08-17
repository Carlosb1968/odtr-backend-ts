# ODTR Backend (TypeScript, Node 20)

Production-grade Express + Mongoose + Zod + Socket.io backend with tests and CI.

## Quick Start (Local)

```bash
nvm use 20
cp .env.example .env
npm ci
npm run dev
```

Open http://localhost:$PORT/health

## Scripts

- `npm run dev` – hot-reload dev server
- `npm run build` – compile TypeScript
- `npm run start:prod` – run dist build
- `npm test` / `npm run test:unit` / `npm run test:int`
- `npm run lint` / `npm run format`

## Env Vars

See `.env.example`. Required: `MONGODB_URI`, `JWT_SECRET`.

## Render Deployment

1. Push to GitHub.
2. In Render, **New > Web Service** with this repo.
3. Build: `npm ci && npm run build`
4. Start: `npm run start:prod`
5. Add environment variables:
   - `MONGODB_URI` – your MongoDB Atlas URI
   - `JWT_SECRET` – a strong secret, min 16 chars
   - `CORS_ORIGIN` – your frontend origin or `*` for quick testing

A `render.yaml` is included for Infra-as-code provisioning.

## API Reference

Light `openapi.yaml` is provided. Import `postman_collection.json` for quick testing.

## Reliability & Security

- Zod validation on inputs
- Consistent error shape
- Security middlewares: Helmet, CORS, Rate limit, xss-clean, mongo-sanitize
- Typed Socket.io events
- Unit + integration tests with Jest + Supertest
- GitHub Actions CI: install, build, test on Node 20

## Folder Structure

```
src/
  config/      # env loader (zod)
  controllers/ # request handlers
  db/          # mongoose connection
  middlewares/ # error + auth + validate
  models/      # mongoose schemas
  routes/      # routers per domain
  services/    # business logic
  types/       # socket types
  index.ts     # app/bootstrap
  socket.ts    # socket.io init
```

## Notes

- `/payments/checkout` is a demo stub returning a fake session ID.
- For production payments, integrate Stripe Checkout/Payment Intents with webhooks.
- `/admin/*` endpoints require an admin JWT.
- `/messages/:jobId` is mounted under `/messages` router; pass a valid job ID.
