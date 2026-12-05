# Vercel Deployment

## GitHub prerequisites

Repository: https://github.com/sauzachriszelann-debug/lostandfound

- Push the source, migrations, lockfile, and documentation. Do not push `.env.local`, database passwords, service-role keys, `.next`, `node_modules`, or private local backups.
- Use the intended `main` branch and the existing Next.js project root.

## Vercel setup

1. Sign in at [Vercel](https://vercel.com/dashboard) using the account that can access the repository.
2. Choose **Add New > Project** and import `sauzachriszelann-debug/lostandfound` from GitHub.
3. Confirm **Next.js** as the framework, root directory `./`, and the default Next.js build settings. Use a supported Node.js version (22 or newer).
4. Under Environment Variables, enter the two values from the local `.env.local`:

   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

   The publishable key is intended for the browser; never enter a database password or a privileged service-role/secret key here.
5. Choose **Deploy**. Check the build output and open the resulting production URL.
6. In Supabase **Authentication > URL Configuration**, set the Site URL to the final Vercel HTTPS URL and add that URL to the redirect allowlist. Keep the local development URLs for local testing. Configure custom SMTP if general students need confirmation and reset emails.
7. Visit the live site in an independent browser. Complete the live verification checklist and record the final URL in `README.md` and the presentation.

If the environment variables are edited after a deployment, redeploy to include the new values in the Next.js client bundle. Do not create unnecessary paid resources. Do not claim successful deployment until the URL is reachable and authentication/database operations have been checked.

Official reference: [Vercel environment variables](https://vercel.com/docs/environment-variables), [Git deployments](https://vercel.com/docs/git).
