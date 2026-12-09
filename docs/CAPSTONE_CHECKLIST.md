# Solana Capstone — final submission checklist

**Instructor:** Andreia Canadas  
**Deadline:** December 13, 2026, 3:59 PM  
**Demo Days:** December 15–16, 2026  
**Repository:** https://github.com/worldlabsprotocol-ux/turbin3-pre-req-vault  
**Program ID (devnet):** `DrkFYttwjh819w1t5jfKvv4AwE3aasNuikpGmsMjGbPP`  

Status legend: **DONE** = verified locally with evidence · **PUSH** = present locally; confirm on GitHub after push · **YOU** = founder action remaining  

---

## Rubric-aligned items (8)

| # | Requirement | Status | Evidence |
|---|-------------|--------|----------|
| 1 | Working Anchor program deployed to Solana **devnet** | **DONE** | Program account executable; Explorer link in README |
| 2 | Devnet instruction evidence (Phase 3) | **DONE** | Four confirmed txs from one-shot `anchor test --skip-deploy --skip-build` (initialize/deposit/withdraw+CPI/close). Separate from the read-only verifier. |
| 2b | Reproducible on-chain evidence checks | **DONE** | `verify-devnet-evidence.mjs` → 4/4 **read-only** checks PASSED (program, txs, CPI logs, registration PDA). This is **not** a Mocha suite re-run. |
| 3 | Devnet Program ID documented in README | **DONE** | README “Deployed Program ID” table |
| 4 | Screenshot of evidence checks embedded in README | **DONE** | `docs/devnet-tests-screenshot.png` (verifier output; README labels it as read-only checks) |
| 5 | Program specifications + architecture diagrams | **DONE** | README specs + PDA tables; `docs/architecture.md`; `docs/architecture-diagram.png` |
| 6 | GitHub repository ready for submission | **DONE** | Pushed commit `b61d87b3657f18ff25c20d5b558d7d9469105702` to `origin/main`; required paths verified via GitHub API |
| 7 | Live demo under 5 minutes | **DONE** (materials) | `docs/Demo_Day_Solana_Capstone.pptx` (5 slides) + `docs/DEMO_DAY_SCRIPT.md` (~4 min). **YOU** rehearse live. |
| 8 | Individual contribution reflection (Google Doc or PDF) | **DONE** (draft) | `docs/INDIVIDUAL_REFLECTION.md` — **YOU** export to Google Doc/PDF and submit in the form required |

---

## Local artifacts created / updated this pass

| Path | Role |
|------|------|
| `README.md` | Capstone framing, Program ID, screenshot, specs, security, Demo Day links |
| `docs/devnet-tests-screenshot.png` | Embedded passing-evidence screenshot |
| `docs/devnet-evidence-verify.log` | UTF-8 verifier output |
| `scripts/verify-devnet-evidence.mjs` | Read-only re-verification (no re-registration) |
| `docs/architecture.md` | Specs + security considerations section |
| `docs/Demo_Day_Solana_Capstone.pptx` | ≤5-slide Demo Day deck |
| `docs/DEMO_DAY_SCRIPT.md` | ~4-minute speaking script |
| `docs/INDIVIDUAL_REFLECTION.md` | Individual reflection draft |
| `docs/CAPSTONE_CHECKLIST.md` | This file |

---

## GitHub sync status (verify before claiming “submitted”)

Run from the vault repo after commit:

```bash
git status
git push origin main
# Then confirm on GitHub that these exist on main:
# README.md (with screenshot embed)
# docs/devnet-tests-screenshot.png
# docs/Demo_Day_Solana_Capstone.pptx
# docs/DEMO_DAY_SCRIPT.md
# docs/INDIVIDUAL_REFLECTION.md
# docs/CAPSTONE_CHECKLIST.md
# scripts/verify-devnet-evidence.mjs
```

| Check | Status |
|-------|--------|
| Local working tree includes new artifacts | Committed |
| Pushed to `origin/main` | **DONE** — `a011dd0..b61d87b` (no force-push) |
| Public repo URL reachable | https://github.com/worldlabsprotocol-ux/turbin3-pre-req-vault |
| Commit SHA | `b61d87b3657f18ff25c20d5b558d7d9469105702` |

---

## Explicitly blocked / founder-owned

1. **Portal / LMS upload** — submit the GitHub URL (and any other form fields) to the cohort portal.  
2. **Reflection format** — convert `docs/INDIVIDUAL_REFLECTION.md` to Google Doc or PDF if required, then submit.  
3. **Demo Day live delivery** — rehearse the 4-minute script; keep Explorer withdraw tx open; do **not** re-run Phase 3 withdraw.  

---

## What is intentionally out of scope

- No new AMM invented for this submission (vault + CPI is the audited deliverable).  
- Abraxas protocol is **not** this Solana Anchor assignment.  
- No mainnet deployment.  
- No re-execution of registration on the Phase 3 wallet.

---

## Final readiness statement

**Engineering + evidence artifacts:** on GitHub `main` at `b61d87b…`; Phase 3 txs on-chain; read-only verifier 4/4.  
**Cohort submission:** GitHub package is published. Remaining founder steps are portal URL submit, reflection Doc/PDF if required, and Demo Day.  
**Do not equate** the read-only verifier with a fresh full Mocha/`anchor test` run.
