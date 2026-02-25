# GTO Beginner Trainer (MVP)

Beginner-friendly poker training web app for **Cash Games** and **Tournaments**.
Educational only — no real-money or gambling integrations.

## Stack

- Next.js (App Router) + TypeScript + Tailwind
- SQLite + Prisma (local dev)
- Vitest (unit)
- Playwright (smoke e2e)
- ESLint + Prettier

## Features

- Beginner onboarding glossary and concept primer
- Global mode switch: Cash (100bb) / Tournament (push-fold first)
- Preflop trainer with starter range guidance for 6-max
- **Postflop trainer** with a simplified educational solver (equity + draw + nut advantage + SPR)
- Push/Fold trainer using simplified Nash-style approximation (clearly labeled)
- Immediate feedback and “why this is correct” bullets for every option
- Progress tracking + recent mistakes + next drill recommendation
- Export/import progress as JSON (local profile, no auth)

## Local setup

```bash
npm install
cp .env.example .env
npm run prisma:generate
npm run prisma:migrate -- --name init
npm run dev
```

## Testing

```bash
npm run test
npm run test:e2e
```
