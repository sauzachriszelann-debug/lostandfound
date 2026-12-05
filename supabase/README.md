# Supabase database setup

Step 3 prepares the database. Step 4 connects the Next.js login and registration UI to Supabase Auth; see [authentication setup](AUTH_SETUP.md). Step 5 connects reports and categories to the authenticated Supabase Data API. See [CRUD verification](CRUD_TESTING.md) for live testing before deployment.

## Apply to a new Supabase project

1. Create or select the intended development project at [Supabase Dashboard](https://supabase.com/dashboard).
2. Open **SQL Editor** and run `migrations/20261205000100_initial_schema.sql` once. This is a single transaction and is intended for a new schema; it does not drop or overwrite existing tables.
3. Run `verify_schema.sql` to check the three tables, foreign keys, RLS policies, and seven original categories. Do not run the migration a second time against the same database.
4. On a disposable development database, run `tests/permissions.sql` to verify the Student/Admin access rules. Its test data is rolled back.

## Data model

| Table | Primary key | Relationships / purpose |
| --- | --- | --- |
| `profiles` | `id` (UUID) | References `auth.users(id)`; stores the role and optional name. |
| `categories` | `id` (text slug) | Retains existing category IDs, names, icons, themes and descriptions. |
| `reports` | `id` (UUID) | `owner_id` references `profiles(id)`; `category_id` references `categories(id)`. |

Each user can submit many reports; each category can contain many reports. A category linked to a report cannot be deleted. Ownerless records are supported for future legacy imports or deleted accounts, but Students cannot edit them.

The database retains the original lost/found type separately from claim status, so an Admin can claim or unclaim without losing the original type. `report_type` is `lost` or `found`; `status` is `open` or `claimed`. The subsequent UI integration will map these to the existing badges.

## Access rules

| Action | Student | Admin |
| --- | --- | --- |
| Read reports and categories | Yes | Yes |
| Submit an own open report | Yes | Yes |
| Edit report details | Own only | Any |
| Delete reports | No | Yes |
| Mark claimed/unclaimed | No | Yes |
| Create/edit/delete categories | No | Yes, except categories in use |
| Read profiles | Own only | All |
| Assign an Admin role from the browser | No | No |

Anonymous accounts cannot read report contact information or modify records. New Auth users receive a `student` profile automatically. In the authentication step, an administrator will be assigned by an authorized database operator using the actual Auth user UUID, never through user-provided registration metadata.

No passwords, API keys or credentials belong in this migration. Existing browser records have not been transferred or deleted; Supabase is now the application data source.
