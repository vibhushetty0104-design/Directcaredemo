# DirectCare Platform

DirectCare now has a production-oriented Phase 1 platform foundation built on Next.js, TypeScript, Tailwind, Supabase Auth, and PostgreSQL-ready SQL migrations.

## What is included

- Existing homepage preserved and migrated into the Next.js app router
- Supabase authentication for sign in and patient self-serve signup
- Role-aware platform routing for `patient`, `doctor`, and `admin`
- Protected dashboards for each role
- Initial PostgreSQL schema and row-level security migration
- `/api/symptom-check` mock route for healthcare intelligence

## Quick start

1. Install dependencies:

```bash
npm install
```

2. Copy `.env.example` to `.env.local` and add:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

3. In Supabase, run the SQL migration in:

`supabase/migrations/0001_initial_schema.sql`

4. Start the app:

```bash
npm run dev
```

## Phase guidance

- Phase 1: complete in this codebase
  - schema
  - auth
  - roles
- Phase 2: doctor dashboard actions
- Phase 3: appointments and reports
- Phase 4: richer AI symptom workflows
