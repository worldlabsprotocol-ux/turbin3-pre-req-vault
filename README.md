# Solana Capstone — Anchor Vault with Registration CPI

**Instructor:** Andreia Canadas  
**Submission deadline:** December 13, 2026, 3:59 PM  
**Demo Days:** December 15–16, 2026  

Anchor vault on **Solana devnet**. `withdraw` returns SOL via PDA signer seeds and CPIs into the Turbin3 registration program to record a GitHub username. This repository is the Solana cohort deliverable (not Abraxas product code).

**GitHub:** [worldlabsprotocol-ux/turbin3-pre-req-vault](https://github.com/worldlabsprotocol-ux/turbin3-pre-req-vault)

---

## Deployed Program ID (Solana devnet)

| | |
|--|--|
| **Network** | Solana **devnet** |
| **Vault Program ID** | [`DrkFYttwjh819w1t5jfKvv4AwE3aasNuikpGmsMjGbPP`](https://explorer.solana.com/address/DrkFYttwjh819w1t5jfKvv4AwE3aasNuikpGmsMjGbPP?cluster=devnet) |
| **Registration program** | `TRBZyQHB3m68FGeVsqTK39Wm4xejadjVhP5MAZaKWDM` |
| **GitHub username (on-chain)** | `worldlabsprotocol-ux` |
| **Registration PDA** | [`6cAp3qGX91HWE1LMyfmFP9KAU8J2eFCX6N9Cdp98dWv5`](https://explorer.solana.com/address/6cAp3qGX91HWE1LMyfmFP9KAU8J2eFCX6N9Cdp98dWv5?cluster=devnet) |

Program deploy slot: **512917871** (ProgramData `GfiAXAwtwLk8AdKzU1TqpBPTPufGmusrCLwbXBxAj6B4`).

---

## Devnet evidence (two layers — keep them distinct)

### A) Phase 3 instruction transactions (historical, one-shot)

The Mocha suite in `tests/pre-req-vault.ts` (initialize → deposit → withdraw+CPI → close) was executed **once** against the live deployed program with `anchor test --skip-deploy --skip-build`. Those four confirmed **devnet** signatures are the on-chain record of that run.

Registration is already on-chain for this wallet — **do not re-run** Phase 3 withdraw (or a full `anchor test` that would hit registration again) on the registration keypair.

| Instruction (Phase 3) | On-chain result | Signature |
|-----------------------|-----------------|-----------|
| Initialize vault | Confirmed | [`5cQadHMX…`](https://explorer.solana.com/tx/5cQadHMX6WuYnhCjeD6tc9H8r9j1byKKJLCQ2oekcx9Wy5ZrozbugPAiaebyJuPrXuDPr4Aq97wDiutp9PhGRRVS?cluster=devnet) |
| Deposit 1 SOL | Confirmed | [`5h5KX85…`](https://explorer.solana.com/tx/5h5KX85ELP3EMAETPXN8dBGtseiHNviDqzpdjdcjQg1orfFwk9bUiKL2Xk7yZizJubKtMZjzwxa9SRb32Mr8GaRD?cluster=devnet) |
| Withdraw 0.5 SOL + **registration CPI** | Confirmed | [`438pmVMP…`](https://explorer.solana.com/tx/438pmVMPVd9vL1cLP7HpXheGFveNiSLndCMSpNHvD8mwikKif8HBYzNK1bEeAtppcSSM6pBWRBEQ6XDgMz1gyTby?cluster=devnet) |
| Close vault | Confirmed | [`2itXiEQ…`](https://explorer.solana.com/tx/2itXiEQstCmaGa7G3viDkuu4zXeoqtRhTJDP8bZ5NYdreZRidRyLWmAnxC7ukbYzBhq7C6aGzN7rUVowL3Y12zRA?cluster=devnet) |

### B) Read-only evidence verifier (reproducible — **not** a Mocha re-run)

`scripts/verify-devnet-evidence.mjs` does **not** execute the Anchor/Mocha test suite. It performs four **read-only** RPC checks against existing on-chain state:

1. Vault program account is executable on devnet  
2. The four Phase 3 transaction signatures above still resolve as successful  
3. Withdraw logs include the registration `initialize` CPI  
4. Registration PDA exists with GitHub `worldlabsprotocol-ux`

```bash
node scripts/verify-devnet-evidence.mjs
```

![Devnet evidence verification — 4/4 read-only checks PASSED](docs/devnet-tests-screenshot.png)

Full log: [`docs/devnet-evidence-verify.log`](docs/devnet-evidence-verify.log)

**Wording note:** “4/4 PASSED” in the screenshot refers to these **evidence checks**, not a claim that Mocha was re-executed on this date.

---

## Program specifications

| Instruction | Signers | Accounts | On-chain effect |
|-------------|---------|----------|-----------------|
| **initialize** | User | `vault_state` (init), `vault` (PDA), System | Creates `VaultState`; stores PDA bumps |
| **deposit** | User | `vault`, `vault_state`, System | Lamports: user → vault PDA |
| **withdraw** | User; vault PDA (`invoke_signed`) | `vault`, `vault_state`, `application_account`, `application_program`, System | Lamports: vault → user; **CPI** `registration::initialize("worldlabsprotocol-ux")` |
| **close** | User; vault PDA | `vault`, `vault_state` (close), System | Drains vault; closes state; rent to user |

### PDA architecture

| Account | Seeds | Owning program |
|---------|-------|----------------|
| Vault state | `["state", user_pubkey]` | Vault |
| Vault lamports | `["vault", vault_state_pubkey]` | Vault |
| Registration / prereqs | `["prereqs", user_pubkey]` | Registration |

### Security considerations

- User is the required signer on every instruction; vault PDAs are derived from the user’s pubkey.
- Outbound SOL uses `invoke_signed` with stored bumps — only the program can move vault lamports.
- Registration CPI uses `seeds::program = application_program` so the prereqs PDA cannot be spoofed under another program id.
- Keypairs and seed phrases are never committed (`target/deploy/*-keypair.json`, `id.json` stay local).
- Deploy and Phase 3 tests target **devnet only** (never mainnet).

Details: [`docs/architecture.md`](docs/architecture.md)

---

## Architecture diagram

![Vault architecture — initialize → deposit → withdraw (CPI) → close](docs/architecture-diagram.png)

- Specs + Mermaid: [`docs/architecture.md`](docs/architecture.md)
- Source: [`docs/architecture-diagram.mmd`](docs/architecture-diagram.mmd)
- Video walkthrough: [YouTube](https://youtu.be/Q9T4i_pILys) · script [`docs/VIDEO_SCRIPT.md`](docs/VIDEO_SCRIPT.md)

---

## Cohort extension (CPI)

In `programs/pre-req-vault/src/instructions/withdraw.rs`, after the vault-to-user SOL transfer, the program CPIs `registration::initialize` with `GITHUB_USERNAME` from `constants.rs` (`worldlabsprotocol-ux`).

---

## Local development

- **Toolchain:** WSL Ubuntu — Rust, Solana CLI, Anchor **1.1.2** (`avm`)
- **Tests:** `cluster = "devnet"`, `skip_local_validator = true` in `Anchor.toml`
- **WSL + `/mnt/c`:** Linux Node for Anchor npm steps — [`docs/IDL_FIX.md`](docs/IDL_FIX.md)

```bash
npm install
anchor build
# Deploy once, then test once with skip flags — see docs/DEPLOY_PLAN.md
node scripts/verify-devnet-evidence.mjs   # safe re-check anytime
```

Never commit keypairs.

---

## Capstone / Demo Day artifacts

| Artifact | Path |
|----------|------|
| Submission checklist | [`docs/CAPSTONE_CHECKLIST.md`](docs/CAPSTONE_CHECKLIST.md) |
| Demo Day slides (≤5) | [`docs/Demo_Day_Solana_Capstone.pptx`](docs/Demo_Day_Solana_Capstone.pptx) |
| 4-minute presentation script | [`docs/DEMO_DAY_SCRIPT.md`](docs/DEMO_DAY_SCRIPT.md) |
| Individual reflection draft | [`docs/INDIVIDUAL_REFLECTION.md`](docs/INDIVIDUAL_REFLECTION.md) |
| Turbin3 portal notes | [`docs/SUBMISSION.md`](docs/SUBMISSION.md) |

Supplementary Turbin3 Part 2 concept notes (separate from this Anchor program): [`docs/ABRAXAS_CAPSTONE.md`](docs/ABRAXAS_CAPSTONE.md).

---

## Reference

Starter: [ShrinathNR/pre-req-vault](https://github.com/ShrinathNR/pre-req-vault) (`git remote` name: **`upstream`**).
