# Demo Day presentation script (≈4 minutes)

**Audience:** Solana cohort Demo Day (instructor Andreia Canadas)  
**Visuals:** `docs/Demo_Day_Solana_Capstone.pptx` (5 slides) + Explorer tab ready  
**Do not:** re-run Phase 3 withdraw / registration on the cohort wallet  

---

### [0:00–0:35] Slide 1 — What I built

I’m presenting an Anchor vault on Solana **devnet**. Four instructions — initialize, deposit, withdraw, close — with one cohort-specific twist: **withdraw** CPIs into Turbin3’s registration program and records my GitHub username on-chain.

Program ID: `DrkFYttwjh819w1t5jfKvv4AwE3aasNuikpGmsMjGbPP`.  
This is the Solana engineering deliverable; it’s separate from my Abraxas protocol work.

---

### [0:35–1:25] Slide 2 — Architecture (PDAs + CPI)

Each user gets two vault PDAs: **VaultState** seeded with `state` plus the user pubkey, and a **Vault** lamport account seeded with `vault` plus that state.

**Deposit** moves SOL from the user into the vault PDA through the System Program.  
**Withdraw** does two things: first, the vault PDA signs an outbound transfer with `invoke_signed`; second, my program CPIs `registration::initialize` with `worldlabsprotocol-ux`. The outer transaction still has me as signer, so verification sees registration through the vault withdraw path.

---

### [1:25–2:20] Slide 3 — Live evidence (Explorer)

*(Open Explorer on the withdraw tx.)*

Here is the confirmed withdraw transaction on **devnet**:  
`438pmVMP…1gyTby`. Logs show the registration CPI. The registration PDA `6cAp3qGX…` stores GitHub `worldlabsprotocol-ux`.

I also keep a read-only verifier — `node scripts/verify-devnet-evidence.mjs` — that re-checks the program account, those four Phase 3 signatures, CPI logs, and the PDA without sending new transactions. Last run: **4/4 evidence checks PASSED**. That verifier is not a Mocha re-run.

---

### [2:20–3:20] Slide 4 — Evidence, security, reproducibility

Phase 3 (one-shot): initialize → deposit 1 SOL → withdraw 0.5 SOL + CPI → close — four confirmed txs on the **deployed** program. Reproducible demos use the read-only verifier, not another `anchor test` on this wallet.

Security highlights: user signer on every instruction; PDA bumps stored and reused for `invoke_signed`; registration PDA constrained with `seeds::program`; no keypairs in git; **devnet only**.

Repo README embeds the Program ID, architecture diagram, and the evidence-check screenshot.

---

### [3:20–4:00] Slide 5 — Closing / Q&A

Takeaways: PDA custody, System Program transfers, and a real cross-program invoke on withdraw — all verified on live devnet.

Links: GitHub `worldlabsprotocol-ux/turbin3-pre-req-vault`, Explorer program page, YouTube walkthrough if needed.

Happy to take questions on the CPI accounts, bump handling, or the evidence verifier.

---

## Demo Day prep checklist

1. Slides open; Explorer withdraw tx bookmarked (devnet cluster).  
2. Optional: terminal ready to run `node scripts/verify-devnet-evidence.mjs` (read-only).  
3. Do **not** run `anchor test` Phase 3 again on the registration wallet.  
4. Speak from this script; stay under five minutes.
