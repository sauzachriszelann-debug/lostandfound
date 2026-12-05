# Final Project Presentation - Recording Script

**IT 415 - Final Examination | BSIT 4E**  
**Project:** Campus Lost & Found Management System  
**Team:** Arabella P. Gella, Shaina L. Ma-ano, Chriszel Ann D. Sauza

Suggested duration: 5-7 minutes. Present the actual Vercel site and GitHub repository, not just slides. The lines below are a draft; only claim a result after the group has verified it. Hide passwords, tokens, student contact information, and unrelated browser tabs. Do not record before live checks are complete.

## 1. Title (20 seconds)

"Good day. We are Arabella P. Gella, Shaina L. Ma-ano, and Chriszel Ann D. Sauza from BSIT 4E. Our project is the Campus Lost & Found Management System, developed for IT 415, Application Development and Emerging Technologies."

## 2. Description (35 seconds)

"Students often experience difficulty locating belongings because information is scattered across different communication channels. Our system provides one centralized portal for reporting, finding, and managing lost and found items within the campus. It is intended for students and authorized campus administrators. Students manage their own reports, while administrators maintain overall records and track claims."

## 3. Official modules (45 seconds)

"The system contains seven major modules: User Authentication and Authorization; Dashboard; Lost and Found Reporting; Browse and Search; My Reports; Report and Claim Management; and Category Management. Students have access to the reporting and browsing functions, while administration tools are restricted to authorized accounts."

Show the scope submission form briefly, followed by the live login page. Explain that the modules match the approved scope.

## 4. Technologies used (45 seconds)

"We started with an HTML, CSS and JavaScript prototype, then migrated the interface to Next.js and React while preserving the design. The backend uses Supabase Authentication and PostgreSQL. The three related tables are profiles, reports and categories. Each report references an owning user profile and an item category through foreign keys. Row Level Security protects Admin and Student operations at database level, not just by hiding buttons."

Show the Supabase Table Editor and explain the UUID relationships; avoid displaying sensitive fields. Explain that `report_type` keeps Lost or Found and `status` separately records Open or Claimed.

## 5. GitHub integration and deployment (35 seconds)

"We used Git and GitHub to track source code changes. The repository includes the React application, SQL migration, permission tests, README and AI-assisted development records. Our Vercel project is connected to the GitHub repository and uses environment variables to connect to Supabase."

Show the actual repository commit list and successful Vercel deployment. Open the production HTTPS URL, not localhost. Say this section only once those results are confirmed.

## 6. Live demonstration (2-3 minutes)

**Student:** Start logged out. Briefly show the Student registration form, then sign in using a verified test Student account. Submit a disposable Lost report and a Found report. Show Dashboard and My Reports; edit the Student's report and save. Browse the general catalog, search/filter, and open another user's report to show Edit/Delete are unavailable. Log out.

Suggested narration: "A Student can report belongings, view all reports and update only their own submissions. The dashboard and My Reports reflect records from the central database."

**Admin:** Select Admin, sign in with the authorized test account. Show reports created by the Student. Open View Details, edit a disposable report, mark it claimed and unclaimed, then delete only a disposable report. Open Categories, create a disposable category, edit it, and delete it. Show that a category in use cannot be deleted. Refresh to demonstrate persistence. Log out.

Suggested narration: "The administrator has additional permissions to manage all reports, claim states and categories. The changes are saved in Supabase and remain after refresh."

## 7. AI-assisted development and conclusion (40 seconds)

"We used OpenAI Codex during planning, interface migration, database design, authentication and debugging. We reviewed the generated work and corrected issues, including role checks and a Windows development path issue. The AI documentation records the original prompts, purposes, evaluation and changes made before use. We also tested the database schema and access rules with isolated regression tests and ran a successful Next.js build."

Show `docs/AI_ASSISTED_DEVELOPMENT.md` and the completed live checklist, explaining the verified outcomes accurately. Add independently documented ChatGPT work if your instructor requires a separate tool record; do not invent usage.

"In conclusion, the system aims to make campus lost-and-found reporting more organized, accessible, and efficient. Thank you for watching."

## Submission details (complete after verification)

- Repository: https://github.com/sauzachriszelann-debug/lostandfound
- Production deployment URL: [Insert verified Vercel link]
- Video link: [Insert uploaded recording link]
- Live testing: [Complete results in FINAL_TEST_CHECKLIST.md]
