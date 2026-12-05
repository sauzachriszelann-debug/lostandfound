# Campus Lost & Found Management System

**IT 415 - Application Development and Emerging Technologies** | BSIT 4E | Davao del Norte State College

**Team:** Arabella P. Gella, Shaina L. Ma-ano, Chriszel Ann D. Sauza

## About the system

The system provides a centralized campus portal for reporting, locating, and managing lost and found belongings. Students can submit, browse, search, and manage their own reports. Administrators oversee all reports, item categories, and claim statuses.

## Official modules

| Module | Function |
| --- | --- |
| Authentication and Authorization | Student registration, email/password sign-in, password recovery, role-based access, and logout. |
| Dashboard | Report counts and the four most recent submissions. |
| Lost and Found Reporting | Submit item name, category, report type, location, date, contact, and description. |
| Browse and Search | Browse all reports, apply filters, search, and view details. |
| My Reports | Students view and edit their own submissions. |
| Report and Claim Management | Admins edit/delete reports and mark items claimed or unclaimed. |
| Category Management | Admins create, view, edit, and delete unused categories. |

## Technology stack

- Next.js App Router, React, JavaScript, and CSS (original UI migrated into reusable React components).
- Supabase Authentication, PostgreSQL, PostgREST Data API, and Row Level Security (RLS).
- Git and GitHub for version control; Vercel is the planned production host.

The original `index.html` is retained as a historical prototype; the final application runs through Next.js and uses real authentication and database records, not the prototype demo credentials or browser-only reports.

## Run locally

Requirements: Node.js 22 or later, npm, and a configured Supabase project.

```sh
npm ci
```

Create `.env.local` using `.env.example` and set the project's public values:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

Apply the [initial database migration](supabase/migrations/20261205000100_initial_schema.sql) once to a new Supabase project; see [database setup](supabase/README.md) and [authentication setup](supabase/AUTH_SETUP.md). Configure the Auth redirect URL and create the first Admin account through the trusted dashboard. Keep email confirmation enabled and configure custom SMTP for general student registration.

```sh
npm run dev -- --hostname 127.0.0.1 --port 3000
npm run build
```

Open http://127.0.0.1:3000/ in a browser. Use the Student or Admin tab and your assigned Supabase email/password. Do not publish actual credentials. `.env.local` is ignored by Git; no secret key is required by the client.

## Database and permissions

```text
auth.users 1 -- 1 profiles
profiles   1 -- many reports
categories 1 -- many reports
```

| Table | Purpose |
| --- | --- |
| `profiles` | Auth UUID, role (`student` or `admin`), optional name, and creation time. A trigger creates Student profiles by default. |
| `reports` | UUID, owner and category foreign keys, report details, original lost/found type, claim state, and timestamps. |
| `categories` | Category slug, name, icon, color theme, description, and creation time. |

Students may read all reports and categories, submit their own reports, and edit their own report details. They cannot delete reports, manage categories, change claim status, promote their own role or transfer report ownership. Administrators may manage all reports and categories; foreign keys protect categories that are linked to reports. Unauthenticated users cannot read report records. The application mirrors the database permissions in its interface, but the database independently enforces them.

## Project evidence and deployment

- [AI-assisted development records](docs/AI_ASSISTED_DEVELOPMENT.md)
- [Build log](BUILD_LOG.md)
- [Final verification checklist](docs/FINAL_TEST_CHECKLIST.md)
- [Vercel deployment guide](docs/DEPLOYMENT.md)
- [Presentation script](docs/PRESENTATION_SCRIPT.md)
- [GitHub repository](https://github.com/sauzachriszelann-debug/lostandfound)

The Next.js production build and isolated browser/database regression tests passed. The actual Admin and Student login were confirmed by the project owner. The final schema, application, and documentation were pushed to GitHub. Complete the live CRUD, registration-email, and deployment checks before recording or submitting the final presentation.

**Live deployment:** Pending until the Vercel project is connected and deployed.
