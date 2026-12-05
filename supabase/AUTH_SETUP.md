# Step 4: Supabase Authentication

## Local configuration

The application uses `@supabase/supabase-js`. Set the project URL and public publishable key in `.env.local` using the names in `.env.example`. The actual local configuration is ignored by Git. Never put a secret/service-role key or database password in the browser or repository.

Run `npm run dev -- --hostname 127.0.0.1 --port 3000` in the project folder after changing environment variables.

## Dashboard configuration

1. Open the campus project, then **Authentication > URL Configuration**.
2. Set the Site URL to `http://127.0.0.1:3000/` during local development. Add `http://127.0.0.1:3000/` and `http://localhost:3000/` to the redirect allowlist. Update these settings with the deployed Vercel URL in Step 7.
3. Under Authentication, keep email/password signup enabled and email confirmation enabled.
4. The built-in Supabase email service is for development: it sends only to organization team members' addresses and is rate limited. Test registration using an authorized team email; configure custom SMTP before opening student registration to general campus users. See [Supabase's email service documentation](https://supabase.com/docs/guides/auth/auth-smtp).

## Provision the first administrator

1. In **Authentication > Users**, use **Add user > Create new user** with a separate administrator email you control and a strong password. For a manually verified administrator account, confirm the email during creation. Do not share the password or add it to Git.
2. Copy the new Auth user's UUID. The database trigger creates a corresponding Student profile by default for every new user.
3. Open **SQL Editor** and execute the following, replacing the placeholder with the actual administrator Auth UUID:

```sql
update public.profiles
set role = 'admin'
where id = 'REPLACE-WITH-ADMIN-AUTH-USER-UUID';

select id, full_name, role from public.profiles
where id = 'REPLACE-WITH-ADMIN-AUTH-USER-UUID';
```

4. Sign in from the Admin tab, using that email and password. The role is retrieved from the protected `profiles` table, not from the selected tab or a user-editable storage flag.

## Test student registration

1. Open the Student tab and select **Create an account**.
2. Enter a full name, an authorized test email, and an 8-character-or-longer password twice.
3. Confirm the verification email. Sign in with the Student tab.
4. Confirm the Auth user and corresponding `student` profile exist; confirm My Reports is visible and Categories is hidden.
5. Try the opposite login tab for each account (must be rejected), refresh the page, and test logout. Test the Forgot Password link using the same authorized email.

The original demo credentials no longer authenticate in the Next.js application. As of Step 5, new reports are stored in Supabase with the authenticated UUID in `owner_id`. Old browser-only records are preserved in browser storage but no longer appear in the cloud catalog unless deliberately imported. They are not automatically assigned to a real person.
