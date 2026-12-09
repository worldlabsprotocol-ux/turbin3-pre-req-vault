# Individual contribution reflection — Solana Capstone

**Course:** Solana cohort (instructor Andreia Canadas)  
**Project:** Anchor vault with registration CPI (`turbin3-pre-req-vault`)  
**GitHub:** https://github.com/worldlabsprotocol-ux/turbin3-pre-req-vault  
**Author:** Individual submission under GitHub identity `worldlabsprotocol-ux`  
**Format:** Draft for Google Doc or PDF export  

---

## Context

This was an **individual** Solana engineering submission. There was no project team for this vault. The starter repository is [ShrinathNR/pre-req-vault](https://github.com/ShrinathNR/pre-req-vault); my work extends that starter with the cohort CPI requirement, devnet deployment, documentation, and Demo Day materials.

This reflection covers **only** work visible in this repository’s history and on-chain evidence. It does not claim Abraxas protocol development as part of this Anchor assignment.

---

## What I personally built and verified

From git history (`worldlabsprotocol-ux` commits on `main`):

1. **Withdraw registration CPI** — Implemented the cohort extension in `programs/pre-req-vault/src/instructions/withdraw.rs`: after the vault→user SOL transfer (`invoke_signed`), CPI into the registration program’s `initialize` with the GitHub constant `worldlabsprotocol-ux`.
2. **Devnet deployment** — Deployed program `DrkFYttwjh819w1t5jfKvv4AwE3aasNuikpGmsMjGbPP` to Solana **devnet** and recorded ProgramData / deploy slot in the README.
3. **Phase 3 live tests (single run)** — Ran the full instruction sequence against the deployed program (initialize, deposit, withdraw+CPI, close). Four confirmed transaction signatures are documented with Explorer links.
4. **On-chain registration** — Registration PDA `6cAp3qGX…` holds GitHub `worldlabsprotocol-ux` under program `TRBZyQHB…`.
5. **Architecture and walkthrough** — Authored architecture diagram (Mermaid → PNG/SVG), README Program ID / PDA / security sections, and a YouTube walkthrough (script in `docs/VIDEO_SCRIPT.md`).
6. **Safe re-verification** — Added `scripts/verify-devnet-evidence.mjs` so reviewers can re-check program account, the four Phase 3 txs, CPI logs, and the registration PDA **without** re-running withdraw (which would fail after first registration).
7. **Capstone packaging** — README screenshot of passing evidence, Demo Day ≤5-slide deck, 4-minute script, and this reflection draft.

---

## Challenges and what I learned

- **Devnet vs local validator:** Cohort credit required evidence against the live cluster. Configuring `Anchor.toml` for `cluster = "devnet"` and `skip_local_validator = true`, then using `--skip-deploy` for the one-shot Phase 3 run, forced me to treat Explorer signatures as the source of truth.
- **One-shot registration:** The registration CPI can succeed only once per user. That taught me to separate **mutating** tests from **read-only** evidence scripts so demos stay reproducible.
- **PDA and CPI account constraints:** Getting `seeds`, bumps, and `seeds::program` right for the prereqs account was the main debugging surface; Anchor’s account macros made the security model explicit once the IDL and remaining accounts lined up.
- **Toolchain friction (WSL):** Building and testing from a Windows-hosted tree under `/mnt/c` required Linux Node for Anchor npm steps (documented in `docs/IDL_FIX.md`).

---

## What I did not do (honest scope)

- I did **not** invent a separate AMM for this submission; the audited deliverable is this vault + CPI.
- I did **not** work with a teammate on this repo’s commits.
- I did **not** redeploy or re-run Phase 3 withdraw after the successful registration (by design).
- Abraxas / RWA concept notes in `docs/ABRAXAS_CAPSTONE.md` are supplementary Turbin3 Part 2 material and are **not** claimed as on-chain work in this program.

---

## Closing

The submission demonstrates end-to-end Anchor practice: PDA custody, System Program transfers, cross-program invocation, devnet deployment, and reproducible verification. Demo Day focuses on the live withdraw CPI and the 4/4 evidence check rather than a product pitch for unrelated systems.

---

*Export this file to Google Docs or PDF for the individual reflection deliverable. Edit tone only if the instructor’s form requires first-person length limits; do not invent additional contributors or features.*
