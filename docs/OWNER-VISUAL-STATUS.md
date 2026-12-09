# Director dashboard visual revision — December 9, 2026
Owner rejected the first version as cluttered and outdated. Revised default screen now presents two project cards, with one planned next action each and real counts of tracked open GitHub proposals (or unknown when source is stale). All workstream rows and the linked graph are behind View project. Prompt library, full visualizer, document links, existing tools and theme controls remain reachable. No records deleted. No write-back or agent activity claimed. Existing draft PR #64 retained; production unchanged. Build and real viewport acceptance must be verified separately.

---

# December 9, 2026 — Two-project director dashboard candidate

Scope: simplify the existing NBO Operations Hub, not create a new dashboard or change Cartilla/LANY source. The homepage shows two projects only; existing prompts, visualizer, colors/day-night, owner review, artwork inventory and secondary tools remain available. No historical content deleted.

## Map A — project and release evidence
- Cartilla: canonical queue #877. Five workstreams #1324–1328, plus existing Tutor #1073; live GitHub open-list snapshots distinguish draft/open/unavailable, not agent execution. Earlier Dec 9 check: main 5e1c8378; latest READY production 3c559eea. Do not treat this dated revision as a fresh deployment check.
- LANY: existing #50, not merged at earlier Dec 9 check; contact receiver not verified. Main and latest READY production were 6bcacafd. Business decisions remain owner-gated.
- Command Center: existing owner-review draft #64, based on the existing branch. No main merge or manual deployment authorized.

## Map B — requested work
Two-project overview → existing Linear assignment/document links → real GitHub evidence + explicit source timestamp → optional graphs/design preferences → repaired prompt library (repository API fields normalized; full text and metadata displayed). Private custom prompts remain device-local; no public write API. GitHub-linked status is cached and read-only; write-back, autonomous dispatch and end-to-end browser acceptance are not established by this checkpoint. Existing secondary screens remain accessible without deletion.

Completion targets: Dec 9 games/source/images; Dec 10 Tutor/audio/stability; Dec 11 commercial review; Dec 12 acceptance decisions. The canonical queue and latest approvals supersede dated targets.

Earlier status and owner-review records follow unchanged.

---

# December 7, 2026 — Owner review and recovery center

**Current official Hub:** main `c919e60c55e032b1cddfe845903801bb60b0da04`; Vercel production deployment `dpl_F53k7M7wUad7319qDe6xbs4uZobv` reports READY at the same revision. Browser behavior has not been retested in this session. The earlier sections below are historical, not current status.

## Repository and release map

```mermaid
flowchart TD
 M[Official Hub main and production] --> O[Existing Overview and Visual Inventory]
 M -.-> R[Owner Review candidate: feat/owner-review-recovery]
 M -.-> P[Existing open work: #45 visual studio, #28 Tutor source refresh, #63 agent studio]
 R --> A[Play and review actual Cartilla and LANY features]
 R --> B[Read-only branch inventory and exact-revision comparisons]
 R --> V[Preview build, browser checks and owner decision pending]
 V -.-> L[Authorized release only after approval]
```

## This session's work map

```mermaid
flowchart LR
 Q[Reuse existing Command Center] --> S[Existing live inventory and historical recovery evidence]
 S --> C[Owner Review page + homepage entry + read-only API]
 C --> T[Exact recorded application links and local visual decisions]
 C --> G[Public branch list and comparison; no deletions]
 T --> W[NOT TESTED: preview on phone and desktop]
 G --> W
 W --> P[Separate owner publication approval]
```

- Coverage: 12 registered games, seven practice modes, 24 lessons, 88 available Workbook pages, 62 Flip Chart sheets, key visual interactions and LANY customer-facing areas. Page and sheet entries navigate within real lessons, not guessed direct-page routes.
- The December 7 recovery heads (#1324–#1328 and #1073) had no matching Vercel deployments when checked. No older candidate is represented as current.
- Owner decisions are local to the browser, exportable, and not release authorization. No private data is stored in the public repository. Branch comparison is not deletion clearance. No external repository, production, authentication or spending changes.
- New code revision before this documentation checkpoint: `20b0b5b3070672268d97196ba1d00a815954a3e3`. Build and actual browser verification still required.

---

# OWNER VISUAL STATUS — NBO OPERATIONS HUB

**Repository:** `https://github.com/ejnburrows-rgb/Command-Center-`  
**Production URL:** [https://nbo-operations-hub.vercel.app](https://nbo-operations-hub.vercel.app)  
**Art Inventory URL:** [https://nbo-operations-hub.vercel.app/art-inventory](https://nbo-operations-hub.vercel.app/art-inventory)  
**Last Checked Date:** 2026-11-09 00:45 UTC  
**Official Main Revision:** `2cb6033` (docs: update OWNER-VISUAL-STATUS with Cartilla 25 PR queue cleanup and branch metrics)  
**Active Production Revision:** Live and verified (HTTP 200)  
**Production Status:** 🟢 **Synchronized with official main & live verified.**

---

## 1. Complete Repository & Release Map

```mermaid
flowchart TD
    MAIN["Official Main Branch (2cb6033)"]
    AREAS["Operations Hub Areas:<br/>• Minimalist Phone-First 3 Project Cards<br/>• Interactive Miniature Status Maps<br/>• Clickable Item Exploration Modal<br/>• Authoritative Source Navigation (AGENTS.md, Rules, Locks)<br/>• Dynamic Art & Activity Inventory (Cartilla source)<br/>• Interactive Mind Map (D3 force-directed)<br/>• Authenticated Management Routes"]
    BRANCHES["Remote Branches (39 total):<br/>• 9 safe merged branches deleted<br/>• Active PRs: 26 open PRs (Sentinel, Dependabot, Jules)<br/>• Closed unmerged PR branches: 12 preserved<br/>• Unique redesign branch: 1 preserved"]
    VERCEL["Vercel Production Deployment<br/>Target: nbo-operations-hub.vercel.app"]
    LIVE["Public Website<br/>https://nbo-operations-hub.vercel.app<br/>Status: 🟢 Live & Verified (HTTP 200)"]

    MAIN --> AREAS
    MAIN -.-> BRANCHES
    MAIN --> VERCEL
    VERCEL --> LIVE
```

---

## 2. Current Session Work Map

```mermaid
flowchart LR
    REQ["Owner Directive: Master Permanent Contract & Branch Hygiene"] 
    --> AUDIT["Audit Remote Branches Across 3 Repos (60 Safe Merged Branches Pruned)"]
    --> RULES["Enforce Universal Operating Contract in AGENTS.md Across All 3 Repos"]
    --> LOCKS["Lock Rejected Skinny Pencil Regression Tests in Cartilla (PR #1291 Merged)"]
    --> QUEUE["Clean Cartilla Queue (25 Safe PRs Merged, 2 Conflicting Closed, 255 Branches)"]
    --> SYNC["Sync LANY Books with origin/main (Commit 2314787 Deployed on Vercel)"]
    --> UPGRADE["Upgrade NBO Operations Hub with Phone-First Cards & Interactive Status Maps"]
    --> VERIFY["Verify 98 Ops Tests, Vitest Suites, and Live Vercel Status"]
```

---

## 3. Branch and Merge Status
- **Official Source:** `main` (`2cb6033`)
- **Remote Branches Audited:** 39 branches remain (26 open PRs, 9 previously pruned safe merged branches, 12 closed unmerged PR branches, 1 redesign branch preserved).
- **Deleted Safe Merged Branches:**
  - `art-inventory-filter`
  - `art-inventory-landing`
  - `art-inventory-page`
  - `art-inventory-pdfview`
  - `feat/cartilla-owner-visual-control-20261023`
  - `feature/nbo-data-universe-20261024`
  - `feature/visualizer-premium-focus-themes-20261024`
  - `fix/native-data-visualizer-20261024`
  - `fix/art-inventory-image-ref`
- **Automatic Merged Branch Cleanup:** GitHub `delete_branch_on_merge` verified ENABLED (`true`).

---

## 4. Current Approved Work & Hub Overview
- **Project Overview:** `DONE and live` (Upgraded with 3 project cards, 7-point verified breakdown, and miniature maps).
- **Interactive Exploration Modal:** `DONE and live` (Tapping any map node or source pill displays What is this, What done, What now, What missing, What needs me, Proof, and GitHub links).
- **Cartilla Production Release:** `DONE and live` (Release candidate `c151d487` deployed to Vercel production under owner authorization 'deploy it'; official main advanced cleanly to `0cc93c0b` with 25 zero-conflict PRs merged, 2 conflicting PRs closed, and 238 vitest suites passing).
- **Art Inventory Viewer & Upload Suite:** `DONE and live` (Reads directly from canonical Cartilla repository).
- **Interactive Mind Map & Operations Suite:** `DONE and live` (98 operations tests passing 100%).
