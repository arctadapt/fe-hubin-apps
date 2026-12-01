# Changelog

## 0.6.0 — UI/UX & interaction refinement

Refined the graphite/amber glass design with a screen-only stylesheet, reusable mobile navigation and skeleton states, page entrances, subtle progress animations, keyboard-accessible tables, improved input validation feedback, and a decorative network illustration on the landing page. Native modal navigation replaces the off-screen drawer, with Escape handling, scroll locking, responsive close and accessible labels. The reference CV remains unchanged. No new dependencies, backend changes, or deployment.

## 0.5.1 — Single reference CV template

Replaced the three visual variants with one monochrome, left-aligned reference layout: contact icons, inline section rules, dates aligned right, bullet descriptions and grouped skills. Added manual projects and LinkedIn fields, adjusted education heading order, and retained editable optional sections. No reference CV or personal details bundled; no backend changes.

## 0.5.0 — CV Builder & PDF Export

Added alumni-only CV Builder, three document templates, profile-derived editable draft, section visibility and ordering, entry editing, and print-specific A4 stylesheet. Browser Save as PDF is used instead of adding a PDF rendering dependency. Edits are temporary and do not mutate profile data. Existing authenticated document upload remains the way to attach exported CVs to applications. Added nine regression tests. No backend or deployment changes.

## 0.4.0 — Alumni & Career Portal

Added alumni professional profile, private documents, job search and wishlist, application submission and history, event registration and participation, and announcement detail. Preserved previous role routing and shared UI. Fixed optional end-date validation; constrained unsupported education and active-state edits. Added nine regression/contract tests. No backend or deployment changes.

## 0.3.0 — Company & Recruitment

Added company profile, own jobs, questions, candidate detail and recruitment status actions.


## 0.2.0 — Admin and Hubin management

Added role-aware management screens, company directory, account creation and activation, alumni master CRUD, event and announcement CRUD, job category CRUD, participant attendance/removal, per-user activity log, shared accessible dialogs and table/pagination, and request/validation tests. All Batch 1 routes are retained. Excel import submission intentionally disabled due to required backend field mismatch. No backend or deployment changes.
