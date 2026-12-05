# Final Verification Checklist

**Target:** Actual Supabase project and the final deployed Next.js app. Use disposable test items and separate Student/Admin accounts. Do not delete genuine reports or reveal passwords during recording.

Status meanings: `PASS (isolated)` = automated regression passed with test identities and a temporary PostgreSQL database; `Confirmed (local)` = team reported successful real login; `Pending live` = still needs confirmation with real accounts and the actual cloud database. Record date, tester, and evidence for each live result.

| # | Test | Prior evidence | Live result |
| --- | --- | --- | --- |
| 1 | Admin email/password login and correct role tab | Confirmed (local) | Pending live deployed |
| 2 | Student email/password login and correct role indicator | Confirmed (local) | Pending live deployed |
| 3 | Invalid credentials and opposite role tab rejected | PASS (isolated) | Pending live |
| 4 | Student registration, confirmation email, automatic Student profile | PASS (isolated) | Pending live |
| 5 | Password reset email and new password flow | PASS (isolated) | Pending live |
| 6 | Student sees My Reports, not Categories | PASS (isolated) | Pending live |
| 7 | Student submits Lost and Found reports | PASS (isolated) | Pending live |
| 8 | Both reports have the correct `owner_id` | PASS (isolated) | Pending live |
| 9 | Student can edit own report; save reflected in database | PASS (isolated) | Pending live |
| 10 | A report by another user and an ownerless report cannot be edited by Student | PASS (isolated) | Pending live |
| 11 | Student cannot delete reports or change claim status | PASS (isolated) | Pending live |
| 12 | Dashboard, Recent Reports and counters reflect records | PASS (isolated) | Pending live |
| 13 | Catalog keyword, report-type, category/location filters and Clear work | PASS (isolated core flows) | Pending live |
| 14 | View Details and modal closing work | PASS (isolated) | Pending live |
| 15 | Admin reads reports submitted by a Student | PASS (isolated) | Pending live |
| 16 | Admin adds and edits Lost/Found reports | PASS (isolated Admin Found submission and edit) | Pending live |
| 17 | Admin claim/unclaim preserves the original report type | PASS (isolated) | Pending live |
| 18 | Admin deletes a disposable test report | PASS (isolated) | Pending live |
| 19 | Admin creates, edits and deletes an unused test category | PASS (isolated) | Pending live |
| 20 | Category with linked reports cannot be deleted | PASS (isolated) | Pending live |
| 21 | Category changes update report form and filter lists | Code path checked | Pending live |
| 22 | Refresh preserves report edits, categories and identity | PASS (isolated) | Pending live |
| 23 | Other signed-in browser sees shared database records | PASS (isolated) | Pending live |
| 24 | Error handling retains data when database write fails | PASS (isolated) | Pending live |
| 25 | Logout prevents previous account access | PASS (isolated) | Pending live |
| 26 | RLS enabled for all three tables; relationships and seed rows | Local SQL tests passed; cloud tables confirmed | Confirmed in dashboard (policy behavior pending live) |
| 27 | Unauthorized writes blocked by actual RLS, not only UI | PASS (isolated SQL) | Pending live verification |
| 28 | Responsive login and dashboard layout | Login screenshots inspected; dashboard desktop inspected | Pending live mobile/tablet |
| 29 | No JavaScript syntax errors / unexpected console errors | PASS (isolated) | Pending live |
| 30 | Production Next.js build | PASS (local) | Pending Vercel |
| 31 | Repository link and meaningful commit history visible | Three final-project commits pushed to GitHub main; local and remote tracking branch match | Push confirmed |
| 32 | Live HTTPS deployment, correct Auth redirect and instructor access | Not yet verified | Pending live |

## Evidence to collect

Capture the live login, Student report submission and My Reports, Admin editing/claiming, category management, Supabase table rows (redact contact information), GitHub commits, Vercel successful deployment, and error-free browser console. Keep passwords and tokens out of screenshots. Complete the test result column before final submission.
