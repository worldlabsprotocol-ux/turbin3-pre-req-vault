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
| 6 | GitHub repository ready for submission | **PUSH** | Local artifacts ready; uncommitted files must be committed + pushed (see below) |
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
| Local working tree includes new artifacts | Present (commit pending until you approve) |
| Pushed to `origin/main` | **Blocked until you authorize commit + push** |
| Public repo URL reachable | https://github.com/worldlabsprotocol-ux/turbin3-pre-req-vault |

---

## Explicitly blocked / founder-owned

1. **Git commit + push** of the new docs/screenshot/verifier — requires your approval (shared remote).  
2. **Portal / LMS upload** to the cohort submission form (GitHub URL, reflection Doc/PDF, any extra fields).  
3. **Demo Day live delivery** — rehearse the 4-minute script; keep Explorer withdraw tx open; do **not** re-run Phase 3 withdraw.  
4. **Reflection format** — convert `INDIVIDUAL_REFLECTION.md` to Google Doc or PDF if the form requires that format.

---

## What is intentionally out of scope

- No new AMM invented for this submission (vault + CPI is the audited deliverable).  
- Abraxas protocol is **not** this Solana Anchor assignment.  
- No mainnet deployment.  
- No re-execution of registration on the Phase 3 wallet.

---

## Final readiness statement

**Engineering + evidence artifacts:** complete locally; Phase 3 txs on-chain; read-only verifier 4/4.  
**Submission package:** complete once the new files are **committed, pushed, and confirmed on GitHub**, the reflection is exported if required, and you submit the portal form.  
**Do not claim “submitted” until GitHub push and portal upload are confirmed.**  
**Do not equate** the read-only verifier with a fresh full Mocha/`anchor test` run.
