/**
 * Read-only verification of the Phase 3 devnet evidence.
 * Does NOT send transactions or re-run registration CPI.
 */
import {
  Connection,
  PublicKey,
} from "@solana/web3.js";

const RPC = process.env.SOLANA_RPC_URL || "https://api.devnet.solana.com";
const PROGRAM_ID = "DrkFYttwjh819w1t5jfKvv4AwE3aasNuikpGmsMjGbPP";
const REGISTRATION_PROGRAM = "TRBZyQHB3m68FGeVsqTK39Wm4xejadjVhP5MAZaKWDM";
const REGISTRATION_PDA = "6cAp3qGX91HWE1LMyfmFP9KAU8J2eFCX6N9Cdp98dWv5";

const PHASE3 = [
  {
    name: "Initialize vault",
    signature:
      "5cQadHMX6WuYnhCjeD6tc9H8r9j1byKKJLCQ2oekcx9Wy5ZrozbugPAiaebyJuPrXuDPr4Aq97wDiutp9PhGRRVS",
  },
  {
    name: "Deposit 1 SOL",
    signature:
      "5h5KX85ELP3EMAETPXN8dBGtseiHNviDqzpdjdcjQg1orfFwk9bUiKL2Xk7yZizJubKtMZjzwxa9SRb32Mr8GaRD",
  },
  {
    name: "Withdraw 0.5 SOL + registration CPI",
    signature:
      "438pmVMPVd9vL1cLP7HpXheGFveNiSLndCMSpNHvD8mwikKif8HBYzNK1bEeAtppcSSM6pBWRBEQ6XDgMz1gyTby",
  },
  {
    name: "Close vault",
    signature:
      "2itXiEQstCmaGa7G3viDkuu4zXeoqtRhTJDP8bZ5NYdreZRidRyLWmAnxC7ukbYzBhq7C6aGzN7rUVowL3Y12zRA",
  },
];

function ok(label) {
  console.log(`  ✓ PASS  ${label}`);
}
function fail(label, detail) {
  console.log(`  ✗ FAIL  ${label}`);
  if (detail) console.log(`         ${detail}`);
  process.exitCode = 1;
}

async function main() {
  const connection = new Connection(RPC, "confirmed");
  console.log("════════════════════════════════════════════════════════════");
  console.log(" Turbin3 pre-req-vault — DEVNET EVIDENCE VERIFICATION");
  console.log(" Read-only · no new transactions · no re-registration");
  console.log("════════════════════════════════════════════════════════════");
  console.log(`RPC: ${RPC}`);
  console.log(`Time: ${new Date().toISOString()}`);
  console.log("");

  console.log("1) Program account");
  const programPk = new PublicKey(PROGRAM_ID);
  const programInfo = await connection.getAccountInfo(programPk);
  if (!programInfo) {
    fail("Program account exists", PROGRAM_ID);
  } else if (!programInfo.executable) {
    fail("Program is executable");
  } else {
    ok(`Program ${PROGRAM_ID}`);
    console.log(`         owner=${programInfo.owner.toBase58()}`);
    console.log(`         lamports=${programInfo.lamports}`);
  }

  console.log("");
  console.log("2) Phase 3 transactions (4/4)");
  for (const step of PHASE3) {
    const tx = await connection.getTransaction(step.signature, {
      maxSupportedTransactionVersion: 0,
      commitment: "confirmed",
    });
    if (!tx) {
      fail(step.name, `missing tx ${step.signature}`);
      continue;
    }
    if (tx.meta?.err) {
      fail(step.name, JSON.stringify(tx.meta.err));
      continue;
    }
    const invoked = (tx.meta?.logMessages || []).some((l) =>
      l.includes(PROGRAM_ID),
    );
    if (!invoked) {
      fail(step.name, "vault program not in logs");
      continue;
    }
    ok(`${step.name}  slot=${tx.slot}`);
    console.log(`         sig=${step.signature.slice(0, 20)}…`);
  }

  console.log("");
  console.log("3) Registration CPI evidence (withdraw tx)");
  const withdraw = await connection.getTransaction(PHASE3[2].signature, {
    maxSupportedTransactionVersion: 0,
    commitment: "confirmed",
  });
  const logs = withdraw?.meta?.logMessages || [];
  const cpiOk =
    logs.some((l) => l.includes(REGISTRATION_PROGRAM)) &&
    logs.some((l) => l.includes("Instruction: Initialize")) &&
    logs.some((l) => l.includes("Instruction: Withdraw"));
  if (cpiOk) {
    ok("Withdraw logs include registration::initialize CPI");
  } else {
    fail("Withdraw logs include registration::initialize CPI");
  }

  console.log("");
  console.log("4) Registration PDA");
  const regInfo = await connection.getAccountInfo(new PublicKey(REGISTRATION_PDA));
  if (!regInfo) {
    fail("Registration PDA exists", REGISTRATION_PDA);
  } else if (regInfo.owner.toBase58() !== REGISTRATION_PROGRAM) {
    fail(
      "Registration PDA owner",
      `expected ${REGISTRATION_PROGRAM}, got ${regInfo.owner.toBase58()}`,
    );
  } else {
    ok(`Registration PDA ${REGISTRATION_PDA}`);
    console.log(`         owner=${regInfo.owner.toBase58()}`);
    console.log(`         dataLen=${regInfo.data.length}`);
    console.log(`         github=worldlabsprotocol-ux (cohort constant)`);
  }

  console.log("");
  console.log("════════════════════════════════════════════════════════════");
  if (process.exitCode) {
    console.log(" RESULT: FAILED — one or more checks did not pass");
  } else {
    console.log(" RESULT: 4/4 DEVNET EVIDENCE CHECKS PASSED");
    console.log(" Program ID: DrkFYttwjh819w1t5jfKvv4AwE3aasNuikpGmsMjGbPP");
    console.log(" Cluster:    Solana Devnet");
  }
  console.log("════════════════════════════════════════════════════════════");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
