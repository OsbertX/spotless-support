# SPOTLESS SUPPORT Admin

This is a separate Next.js backend/admin application for the existing static GitHub Pages website. GitHub Pages cannot run API routes or securely store customer tickets, so this app must be deployed separately (for example, as a Vercel project with the project root set to `support-admin`).

## Included

- PostgreSQL ticket storage through Prisma.
- Public ticket creation API: `POST /api/tickets`.
- Public status lookup: `GET /api/tickets/lookup?reference=SS-YYYYMMDD-XXXXX`.
- Supabase Auth password login for administrators.
- Admin access restricted by the server-side `ADMIN_EMAILS` allowlist.
- Admin dashboard with search, status filtering, ticket detail, priority, status and private admin notes.

## Setup

1. Create a Supabase project and a PostgreSQL database.
2. Copy `.env.example` to `.env.local` and fill in all values. Keep service-role keys and database credentials server-side; never commit real secrets.
3. In Supabase Authentication, create an account for each support administrator and enable email/password sign-in. Add only approved admin email addresses to `ADMIN_EMAILS`.
4. Install dependencies with `npm install`.
5. Create the ticket table with `npm run db:push`.
6. Run locally with `npm run dev`.
7. Deploy this directory as its own project. Set the same environment variables in the hosting provider.

## Connect the existing website

After deployment, set the deployed API base URL in the website's support form and replace its current local-only reference generation / WhatsApp handoff with a POST to `/api/tickets`. Use the returned reference for customer confirmation. Add the public lookup endpoint to the support page if you want customers to check status online.

## Important production work before launch

- Add rate limiting / bot protection at the hosting or edge layer to the public ticket endpoint.
- Configure Supabase email/password policies, strong unique admin passwords and MFA.
- Configure database backups, retention and access monitoring.
- Add transactional email or WhatsApp notifications only after selecting a provider and securing credentials.
- Update the website Privacy Policy to disclose ticket storage, retention, processors and customer status lookup.
- Add a real support contact workflow and staff operating procedure.

The existing GitHub Pages form is not automatically connected by this scaffold. Do not advertise persistent tickets or online status tracking until the backend is deployed, configured, and the public form is connected.
