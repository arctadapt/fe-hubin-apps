# Hubin Apps — Frontend (0.4.0)

Next.js App Router / TypeScript / Tailwind / TanStack Query / React Hook Form / Zod / Motion / Lucide. The Express backend remains independent. This is the cumulative Batch 4 frontend, not a production-complete frontend.

## Run locally

1. Start the Batch 6 tested backend and its PostgreSQL database on port 3001; follow its README, migrations and seed instructions. Configure `CORS_ORIGIN=http://localhost:3000` and `RESET_PASSWORD_URL=http://localhost:3000/reset-password`.
2. Copy `.env.example` to `.env.local`, adjusting `HUBIN_BACKEND_URL` (origin only, without `/v1`).
3. Install dependencies with `npm install`, then `npm run dev`.
4. Open `http://localhost:3000`. Use an existing account or register an alumni account whose NISN and name exist in master data.
5. Run `npm run typecheck`, `npm test`, and `npm run build` after dependencies install. Commit the generated lockfile after review.

The Next.js rewrite forwards `/api/hubin/*` to the backend `/v1/*`. Access tokens are held in memory, refreshed with the backend's HTTP-only refresh cookie. No access tokens are persisted in localStorage. Backend authorization remains the security boundary; the client role check is for navigation/UX, not a replacement for API RBAC. Test cookie forwarding and refresh/logout in the real deployed environment before production. Keep backend secrets out of frontend environment variables.

## Folder layout

- `src/app`: routes and layout only
- `src/components/layout`, `src/components/ui`: shared shell and presentation components
- `src/features`: role-specific screens and feature UI
- `src/services`: API requests, authentication, statistics and resource queries
- `src/hooks`: session state
- `src/types`: response contracts
- `src/validations`: form schemas
- `src/config`: navigation and resource definitions
- `src/utils`: formatting
- `src/styles`: design tokens and shared styles
- `docs/backend-openapi.json`: reference contract exported from Batch 6
- `docs/DESIGN.md`: design decisions and attribution

## Implemented in Batch 1

- Landing, login, alumni registration, forgot/reset password screens.
- Shared workspace for Admin, Hubin, Company and Alumni, with role-aware navigation.
- Role-specific statistics, application distribution, recent notifications and profile summaries.
- API-backed read-only lists (users, master alumni, jobs, categories, events, announcements, alumni applications and wishlist); search/pagination where specified by the backend.
- Basic account profile and notification listing/mark all read.
- Responsive layout, focus states, loading/empty/error states and reduced-motion support.

## Implemented in Batch 2

- Admin: create Hubin accounts, list/filter active or deleted users, deactivate/reactivate accounts, view/delete activity logs, create/edit company profiles and accounts, manage categories and announcements.
- Admin and Hubin: create, edit and delete master alumni, with NISN/date validation and registration filter.
- Hubin: create/edit/delete events, view paginated participants, record attendance, remove participants.
- Shared accessible native dialog, allowlisted mutation payloads, validation and server error details, search, pagination, and query invalidation.
- Excel import UI is present but submission is blocked: backend `AuthValidation.js` omits `full_name` while the alumni migration requires it. Fix backend import mapping before enabling it.
- Event scheduling dates are not shown because the backend model has no start/end date fields. Admin does not manage events and Hubin does not manage announcements under the existing API permissions.

## Next batches

Company self-service profile and recruitment management, application form with documents and questions, alumni professional profile editing, CV PDF export, event participation, per-notification actions, real API end-to-end tests and deployment. No dummy data in application pages. `docs/dashboard-preview.html` is a separate visual reference with explicit sample data only; not an application or connected API.

## Verification and blockers

Source syntax, management validation, role contract, and mock-fetch request construction are tested using the globally available TypeScript compiler; see `docs/TESTING.md`. A full Next.js build, dependency resolution, browser interactions with React and end-to-end integration remain unverified because npm registry DNS was unavailable in the authoring environment. No repository, cloud database or deployment was modified.

## Batch 3 — Company & Recruitment (v0.3.0)

Company users can manage their company profile, public logo, own job listings, job questions, and applicant selection. The recruitment module uses the same graphite glass design system and reusable management form, table, dialog, and pagination components. Backend baseline: `be-hubin-apps-batch6-tested.zip`.

- `/dashboard/profile`: read profile using user ID; update using company ID. Public logo assets are proxied through `/hubin-public/:file`; private documents are never served through this path.
- `/dashboard/jobs`: company-scoped jobs, search, category, placement, active status, pagination, create/edit/delete and activate/deactivate.
- Job detail: overview, question CRUD, paginated applicants, candidate profile, answers, and authenticated document downloads.
- Application status follows backend rules: pending → reviewed/approved/rejected; reviewed → approved/rejected; approved and rejected are terminal.
- `src/config/recruitment.ts` defines fields, transitions and mutation descriptors; `src/services/recruitment-service.ts` owns API calls; `src/features/recruitment/` owns UI; `src/types/recruitment.ts` owns API shapes.

Validation: 34 automated tests passed (including 20 previous tests); 47 TS/TSX files passed syntax transpilation; strict semantic checking passed for dependency-free config, service and validation modules. Full Next.js build, React type checking, browser QA, authenticated API integration and deployment remain unverified because frontend dependencies are not installed in the audit runtime. Tests use mocked fetch for requests and do not mutate real backend data. Company storage still relies on the backend's current public/private file storage; migration to production object storage is a later task. Job date forms use calendar dates, matching backend date-only support. Existing timestamp precision is not preserved on editing dates. No backend changes are included.

## Batch 4 — Alumni & Career Portal (v0.4.0)

- Professional profile sections (expertise, education, certification, work and organization experience), contact editing, and private document upload/replacement/download/removal.
- Job cards, search, category and placement filters, job detail, saved jobs, and application dialog with one or two supporting documents and optional question answers.
- Application history, status, answers, document downloads, and withdrawal UI limited to pending applications. Server authorization and validation remain authoritative.
- Event browsing, registration and participated-event list; announcement detail. Event cancellation is not offered by the alumni API and event dates do not exist.
- Education level editing is disabled because AlumniService assigns `education.level`, not `education.level_education`. Active/finished state changes are intentionally limited for existing experiences/certifications because backend date and active-field updates are inconsistent.
- Backend mutations can affect attached documents; UI explicitly warns on removal. Document storage migration, full runtime checks, and previous Excel import blocker remain unresolved.
- CV builder/export, final design refinements, full Next.js build and live integration are subsequent tasks.

## Batch 5 — CV Builder & PDF Export (v0.5.1)

- Alumni-only `/dashboard/cv-builder`, accessible from sidebar and professional profile. Uses existing `GET /alumni/me` via the authenticated API client; no new backend route.
- Single monochrome A4 reference layout; editable name, professional headline, contacts (including LinkedIn and portfolio), summary, categorized skills, education, work, projects, organizations and certifications. Projects and extra skill groups are manually editable, without inventing profile data. Entries can be added or removed; sections can be hidden or reordered.
- Draft exists only in component state. Reset explicitly reloads the currently fetched profile data into the draft. Changes are not written to the backend or saved to browser storage. NISN, document paths and account credentials are not copied into the CV.
- Export invokes the browser print dialog with A4 print styles, excluding workspace chrome and editor. Select Save as PDF, A4, and disable browser-generated headers and footers. Upload the saved file under Profile → Dokumen lamaran to use it in an application. No direct PDF download or automatic upload is included.
- 52/52 automated tests, 63/63 source syntax checks, strict type checking for dependency-free CV model/config/utilities. Full React/Next.js type checking, build, API integration and print output remain unverified: npm DNS failed and the Chromium print smoke attempt timed out. No deployment or backend changes.

## Batch 6 — UI/UX refinement (0.6.0)

The single-reference CV from v0.5.1 is retained. UI refinements live in `src/styles/experience.css` (screen-only plus print exclusions), `components/layout/workspace-navigation.tsx`, `components/layout/mobile-navigation.tsx`, `components/ui/skeleton.tsx`, and `features/landing/network-illustration.tsx`. CSS transitions are deliberately short and respect reduced motion. The existing Motion dependency remains unchanged; no GSAP or smooth-scroll library was added. See `docs/TESTING.md` and `docs/batch6-test-results.txt` for limitations.

Before production, run `npm install`, `npm test`, `npm run typecheck`, and `npm run build`, then verify all four roles on desktop/mobile, modal keyboard behavior and CV PDF printing against the backend.
