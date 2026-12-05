# Step 5: Database CRUD verification

The Next.js application uses the authenticated Supabase client to load reports and categories after login. The UI retains its original components and styling; the browser's report/category localStorage keys are no longer read or written by the Next.js application.

## Live smoke test

Use clearly labeled test reports and a new unused category so existing records are not affected.

1. Sign in as Student and add a Lost report and a Found report. In the Supabase Table Editor, confirm the `reports` rows have generated UUIDs, matching `owner_id`, the chosen `category_id`, `report_type`, and status `open`.
2. Open My Reports, edit one report and confirm the change in Supabase. Refresh the page and confirm the reports remain. Browse and filter all available reports; other users' and ownerless reports must not offer Edit or Delete.
3. Log out and sign in as Admin. Confirm the same reports appear, edit a test report, mark it claimed, then unclaim it. Verify that `status` changes but `report_type` stays the same.
4. Create a test category, edit its name, and delete it. Confirm the row changes in `categories`. A category with linked reports must not be deletable.
5. Delete only a disposable test report as Admin, and confirm it no longer appears after refresh. Log out.

The local development regression used an isolated PostgreSQL engine with the production migration, simulated authentication, and real RLS evaluation. No live account or report data was modified by the automated test. Live tests using the actual Supabase accounts are still required before submission.

## Earlier browser records

Old records remain in the origin-specific localStorage keys `campusLostAndFoundReports` and `campusLostAndFoundCategories`, without changes. They are not automatically copied to the database: this avoids duplicate reports, leaking demo data and misassigning ownership. Import real records only after confirming permission, category mapping, and the actual owning account UUID.
