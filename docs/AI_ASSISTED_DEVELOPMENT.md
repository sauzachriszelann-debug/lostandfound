# IT 415 - AI-Assisted Development Documentation

**Project:** Campus Lost & Found Management System  
**Section:** BSIT 4E  
**Team:** Arabella P. Gella, Shaina L. Ma-ano, Chriszel Ann D. Sauza

These are records of actual prompts from the project's development conversation with OpenAI Codex (the coding agent used in ChatGPT). The quoted prompts are excerpts from the original user requests. Evaluations are based on the observed implementation and tests, not an assertion that the group has independently completed every live check. The team should review the evidence and record its own final assessment before submission. A separate ChatGPT-only session is not claimed here; document one separately if needed to satisfy the instructor's tool requirement.

## Record 1 - Frontend: Report details modal

**Prompt used:** "Please build a modern overlay modal window for the 'View Details' button in the Campus Lost & Found Management System dashboard."

**Purpose:** Improve report details visibility without disturbing the existing dashboard.

**AI tool:** OpenAI Codex.

**Evaluation:** Partially correct. The initial design met the requested layout, but the team subsequently reported unresponsive Edit and Claim actions and an uneditable date.

**What changed before use:** The team requested direct handlers, editable date fields and a reversible claim status, then retained the corrected modal design in the existing prototype. The final React migration kept the same modal structure.

## Record 2 - Debugging and access control

**Prompt used:** "For this step ONLY, perform a full functionality review of the existing Campus Lost & Found Management System. Do NOT add new features. Do NOT redesign the application. Do NOT rewrite the application."

**Purpose:** Review Admin and Student navigation, CRUD actions, storage and JavaScript permissions.

**AI tool:** OpenAI Codex.

**Evaluation:** Partially correct. Source-level review exposed missing direct Admin guards on category management functions. The local-file browser was not available for full click-through then.

**What changed before use:** Added Admin checks to category modal/save/delete handlers rather than relying on hidden buttons. Later browser and PostgreSQL RLS tests strengthened the review; the remaining live checks are explicitly pending.

## Record 3 - Final scope and architecture planning

**Prompt used:** "help me with the PROJECT SCOPE SUBMISSION, here is our proposed system" and "lets do the final proj, scope submissions fist".

**Purpose:** Align the midterm proposal with the final technical requirements, without replacing the existing concept.

**AI tool:** OpenAI Codex (planning and drafting in the ChatGPT conversation).

**Evaluation:** Correct as a proposed plan, not as a completed implementation. The seven modules were retained and Next.js/Supabase were identified as planned final technologies.

**What changed before use:** The team completed the official form in its original format, confirmed BSIT 4E, supplied the submission date, and requested three side-by-side printed names. The technology status was explicitly clarified as planned before implementation.

## Record 4 - Initial Next.js scaffolding

**Prompt used:** "Okay, lets proceed na sa final project. Step by step lang ta sa pag integrate sa Next.js and Supabase without changing the existing design and functionality."

**Purpose:** Add Next.js and React to the existing repository without discarding the original prototype.

**AI tool:** OpenAI Codex.

**Evaluation:** Partially correct initially. Installation succeeded, but the Windows `&` in the folder name broke the default npm executable wrapper.

**What changed before use:** Adjusted the package scripts to invoke the Next.js CLI using Node directly. The first migration served the original HTML unchanged and confirmed the HTTP response and logo. The temporary HTML-serving route was replaced by React in the following phase.

## Record 5 - React frontend implementation

**Prompt used:** "Okay, proceed na ta sa Step 2. Migrate the existing interface to React components without changing the design and functionality."

**Purpose:** Convert the existing login, navigation, dashboard and modals to reusable React components.

**AI tool:** OpenAI Codex.

**Evaluation:** Correct after iteration. The original and migrated desktop login screenshots matched pixel-for-pixel before the authentication form changes; isolated browser workflow tests passed. One missing favicon resource was identified and resolved.

**What changed before use:** Retained the exact original CSS and interaction script while decomposing the interface into 11 React components. Added the logo favicon and reran the regression tests. The original `index.html` remains a historical reference.

## Record 6 - Backend/database and authorization

**Prompt used:** "Okay, proceed na ta sa Step 3: Supabase Database Setup. Step by step lang ta sa pag-create sa profiles, reports, and categories tables without changing the existing design and functionality."

**Purpose:** Establish the required relational database and enforce Admin/Student permissions server-side.

**AI tool:** OpenAI Codex.

**Evaluation:** Correct after SQL test refinement. The migration created three related tables, RLS, the signup trigger, a report-update guard, and seven default categories. An initial test used the wrong expected foreign-key restriction error code for the local PostgreSQL engine.

**What changed before use:** Adjusted the test to accept the legitimate restriction violation, restricted report write grants to allowed columns, and reran all tests successfully. The team executed the migration in Supabase and confirmed three tables and seven category records through screenshots.

## Record 7 - Authentication and registration

**Prompt used:** "Okay, proceed na ta sa Step 4: Supabase Authentication and Student Registration. Step by step lang ta without changing the existing design and functionality."

**Purpose:** Replace demo credentials with Supabase Auth, preserve role tabs, and implement secure Student registration.

**AI tool:** OpenAI Codex.

**Evaluation:** Correct for the implemented and tested flows. The actual project's public API connection succeeded; isolated browser tests covered signup validation, wrong-role rejection, session restoration, logout and recovery. The team confirmed actual Admin and Student logins. Email confirmation and recovery delivery still need live verification.

**What changed before use:** Configured the publishable key and project URL through ignored environment variables, verified roles through `profiles`, rejected role metadata escalation, and provisioned the Admin through the trusted Supabase dashboard. The group kept the existing visual theme.

## Record 8 - Backend CRUD integration and testing

**Prompt used:** "Okay, working na ang Admin ug Student login. Proceed na ta sa Step 5: Supabase Database CRUD Integration. Step by step lang ta without changing the existing design and functionality."

**Purpose:** Replace localStorage for report/category persistence with database-backed CRUD while preserving UI behavior.

**AI tool:** OpenAI Codex.

**Evaluation:** Correct in an isolated end-to-end regression using PostgreSQL and the real migration/RLS policies with simulated Auth requests. The production build passed. The live database CRUD smoke test remains pending by the team's request.

**What changed before use:** Mapped database UUID ownership and separate status/type to the existing card UI, awaited database confirmation before updating the screen, guarded against duplicate actions and stale reads, preserved the original local backups, and tested denied writes, independent accounts, persistence, report and category CRUD, claim/unclaim, and filters.

## Evidence and responsible AI use

- Source code and migration files are in the repository; the [build log](../BUILD_LOG.md) documents the sequence and [verification checklist](FINAL_TEST_CHECKLIST.md) separates isolated results from live tests.
- Do not include private credentials or fabricated prompts, dates, screenshots, or test results. The team should explain the role policies, database relationships, and changes in the video and demonstrate the actual deployed application.
