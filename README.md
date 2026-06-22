# mapsmaster-backend

NestJS backend with Prisma ORM and a Neon Postgres development database.

## Setup

1. Install dependencies.
2. Copy `.env.example` to `.env`.
3. Paste your Neon connection string into `DATABASE_URL`.
4. Run Prisma generate and start the app.

```bash
npm install
npm run prisma:generate
npm run start:dev
```

## Prisma commands

```bash
npm run prisma:validate
npm run prisma:generate
npm run prisma:migrate:dev
npm run prisma:db:push
npm run prisma:studio
```

## Environment

Use the Neon Postgres URL with SSL enabled:

```env
PORT=3000
HOST=127.0.0.1
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DB_NAME?sslmode=require"
JWT_SECRET="change-me"
JWT_EXPIRES_IN="1d"
```

## Notes

- `postinstall` runs `prisma generate` automatically.
- `prebuild` also runs `prisma generate`, so builds stay in sync with the schema.
