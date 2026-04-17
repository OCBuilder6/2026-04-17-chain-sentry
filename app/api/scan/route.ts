import { NextRequest, NextResponse } from "next/server";

const ETHERSCAN_BASE = "https://api.etherscan.io/api";
// Using free public API key (rate limited but works for demo)
const API_KEY = "YourApiKeyToken"; // Free tier — no key needed for basic calls

interface EtherscanTx {
  hash: string;
  from: string;
  to: string;
  value: string;
  timeStamp: string;
  isError: string;
  functionName: string;
}

function computeRisk(
  balanceWei: string,
  txCount: number,
  txs: EtherscanTx[]
): { score: number; factors: string[]; level: "low" | "medium" | "high" | "critical" } {
  const factors: string[] = [];
  let score = 0;

  const balEth = parseFloat(balanceWei) / 1e18;

  if (balEth > 100) {
    score += 25;
    factors.push("High-value target (>100 ETH balance)");
  } else if (balEth > 10) {
    score += 10;
    factors.push("Moderate balance (>10 ETH)");
  }

  const failedTxs = txs.filter((t) => t.isError === "1");
  if (failedTxs.length > 2) {
    score += 20;
    factors.push(`${failedTxs.length} failed transactions detected`);
  } else if (failedTxs.length > 0) {
    score += 8;
    factors.push(`${failedTxs.length} failed transaction(s)`);
  }

  if (txCount > 10000) {
    score += 15;
    factors.push("Extremely high transaction volume (potential exchange/bot)");
  } else if (txCount > 1000) {
    score += 5;
    factors.push("High transaction count");
  }

  const largeOutflows = txs.filter((t) => parseFloat(t.value) / 1e18 > 5);
  if (largeOutflows.length > 0) {
    score += 15;
    factors.push(`${largeOutflows.length} large transfer(s) (>5 ETH) in recent history`);
  }

  const contractCalls = txs.filter((t) => t.functionName && t.functionName.length > 0);
  if (contractCalls.length > 10) {
    score += 5;
    factors.push("Frequent smart contract interactions");
  }

  if (balEth < 0.01 && txCount > 50) {
    score += 20;
    factors.push("Near-zero balance with high activity — potential drainer pattern");
  }

  if (score > 0 && factors.length === 0) {
    factors.push("No significant risk indicators found");
  }

  if (factors.length === 0) {
    factors.push("No significant risk indicators found");
  }

  const clamped = Math.min(score, 100);
  const level: "low" | "medium" | "high" | "critical" =
    clamped >= 60 ? "critical" : clamped >= 40 ? "high" : clamped >= 20 ? "medium" : "low";

  return { score: clamped, factors, level };
}

export async function GET(req: NextRequest) {
  const address = req.nextUrl.searchParams.get("address");

  if (!address) {
    return NextResponse.json({ error: "Address is required" }, { status: 400 });
  }

  // Validate address format
  if (!/^0x[0-9a-fA-F]{40}$/.test(address)) {
    return NextResponse.json(
      { error: "Invalid Ethereum address format" },
      { status: 400 }
    );
  }

  try {
    // Fetch balance, tx count, and recent transactions in parallel
    const [balRes, txCountRes, txListRes] = await Promise.all([
      fetch(
        `${ETHERSCAN_BASE}?module=account&action=balance&address=${address}&tag=latest&apikey=${API_KEY}`
      ),
      fetch(
        `${ETHERSCAN_BASE}?module=proxy&action=eth_getTransactionCount&address=${address}&tag=latest&apikey=${API_KEY}`
      ),
      fetch(
        `${ETHERSCAN_BASE}?module=account&action=txlist&address=${address}&startblock=0&endblock=99999999&page=1&offset=20&sort=desc&apikey=${API_KEY}`
      ),
    ]);

    const [balData, txCountData, txListData] = await Promise.all([
      balRes.json(),
      txCountRes.json(),
      txListRes.json(),
    ]);

    if (balData.status !== "1" && balData.message !== "OK") {
      // Try to handle rate limit or invalid address
      if (balData.result === "Max rate limit reached") {
        return NextResponse.json(
          { error: "Rate limit reached. Please try again in a moment." },
          { status: 429 }
        );
      }
    }

    const balanceWei: string = balData.result || "0";
    const balEth = (parseFloat(balanceWei) / 1e18).toFixed(4);

    // ETH price estimate (static for demo, in prod would fetch from price oracle)
    const ETH_USD = 3200;
    const balUsd = `$${(parseFloat(balEth) * ETH_USD).toLocaleString("en-US", { maximumFractionDigits: 0 })}`;

    // Parse tx count from hex
    const txCountHex = txCountData.result || "0x0";
    const txCount = parseInt(txCountHex, 16);

    const txs: EtherscanTx[] = Array.isArray(txListData.result) ? txListData.result : [];

    const risk = computeRisk(balanceWei, txCount, txs);

    return NextResponse.json({
      address,
      balanceEth: balEth,
      balanceUsd: balUsd,
      txCount,
      recentTxs: txs,
      riskScore: risk.score,
      riskFactors: risk.factors,
      riskLevel: risk.level,
    });
  } catch (err) {
    console.error("Scan error:", err);
    return NextResponse.json(
      { error: "Failed to fetch on-chain data. Please try again." },
      { status: 500 }
    );
  }
}
