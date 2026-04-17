"use client";

import { useState } from "react";
import {
  Search,
  AlertTriangle,
  CheckCircle,
  Shield,
  ExternalLink,
  Clock,
  ArrowUpRight,
  ArrowDownLeft,
  Loader2,
  Info,
} from "lucide-react";

interface Transaction {
  hash: string;
  from: string;
  to: string;
  value: string;
  timeStamp: string;
  isError: string;
  functionName: string;
}

interface ScanResult {
  address: string;
  balanceEth: string;
  balanceUsd: string;
  txCount: number;
  recentTxs: Transaction[];
  riskScore: number;
  riskFactors: string[];
  riskLevel: "low" | "medium" | "high" | "critical";
}

function shortenAddress(addr: string) {
  return `${addr.slice(0, 6)}…${addr.slice(-4)}`;
}

function shortenHash(hash: string) {
  return `${hash.slice(0, 10)}…${hash.slice(-6)}`;
}

function formatValue(weiStr: string): string {
  const eth = parseFloat(weiStr) / 1e18;
  if (eth === 0) return "0 ETH";
  if (eth < 0.001) return `< 0.001 ETH`;
  return `${eth.toFixed(4)} ETH`;
}

function timeAgo(timestamp: string): string {
  const diff = Date.now() / 1000 - parseInt(timestamp);
  if (diff < 60) return `${Math.floor(diff)}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

function computeRisk(
  balance: string,
  txCount: number,
  txs: Transaction[]
): { score: number; factors: string[]; level: "low" | "medium" | "high" | "critical" } {
  const factors: string[] = [];
  let score = 0;

  const balEth = parseFloat(balance) / 1e18;

  // High value target
  if (balEth > 100) { score += 25; factors.push("High-value target (>100 ETH)"); }
  else if (balEth > 10) { score += 10; factors.push("Moderate balance (>10 ETH)"); }

  // Recent failed transactions
  const failedTxs = txs.filter((t) => t.isError === "1");
  if (failedTxs.length > 2) { score += 20; factors.push(`${failedTxs.length} failed transactions detected`); }

  // Very high tx frequency (potential bot/exploit)
  if (txCount > 10000) { score += 15; factors.push("Extremely high transaction count"); }
  else if (txCount > 1000) { score += 5; factors.push("High transaction count"); }

  // Large outflows in recent txs
  const largeOutflows = txs.filter(
    (t) => parseFloat(t.value) / 1e18 > 5
  );
  if (largeOutflows.length > 0) {
    score += 15;
    factors.push(`${largeOutflows.length} large outflow(s) in recent history`);
  }

  // Contract interactions with unknown functions
  const contractCalls = txs.filter((t) => t.functionName && t.functionName.length > 0);
  if (contractCalls.length > 5) { score += 5; factors.push("Frequent smart contract interactions"); }

  // Zero balance but many txs = drainer pattern
  if (balEth < 0.01 && txCount > 50) {
    score += 20;
    factors.push("Near-zero balance with high activity — potential drainer pattern");
  }

  if (factors.length === 0) factors.push("No significant risk indicators found");

  const level =
    score >= 60 ? "critical" : score >= 40 ? "high" : score >= 20 ? "medium" : "low";

  return { score: Math.min(score, 100), factors, level };
}

const RISK_CONFIG = {
  low: { label: "Low Risk", color: "text-green-600", bg: "bg-green-50", border: "border-green-200", bar: "bg-green-500" },
  medium: { label: "Moderate Risk", color: "text-yellow-600", bg: "bg-yellow-50", border: "border-yellow-200", bar: "bg-yellow-500" },
  high: { label: "High Risk", color: "text-orange-600", bg: "bg-orange-50", border: "border-orange-200", bar: "bg-orange-500" },
  critical: { label: "Critical Risk", color: "text-red-600", bg: "bg-red-50", border: "border-red-200", bar: "bg-red-500" },
};

// Demo addresses for quick testing
const DEMO_ADDRESSES = [
  { label: "Vitalik.eth", address: "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045" },
  { label: "Uniswap V3 Router", address: "0xE592427A0AEce92De3Edee1F18E0157C05861564" },
  { label: "Binance Hot Wallet", address: "0x28C6c06298d514Db089934071355E5743bf21d60" },
];

export default function AddressChecker() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function scan(address?: string) {
    const addr = address || input.trim();
    if (!addr) return;

    // Validate Ethereum address format
    if (!/^0x[0-9a-fA-F]{40}$/.test(addr) && !/\.eth$/.test(addr)) {
      setError("Please enter a valid Ethereum address (0x...) or ENS name (.eth)");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);
    if (address) setInput(address);

    try {
      const res = await fetch(`/api/scan?address=${encodeURIComponent(addr)}`);
      const data = await res.json();

      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to scan address");
      }

      setResult(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Scan failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const riskCfg = result ? RISK_CONFIG[result.riskLevel] : null;

  return (
    <div className="space-y-4">
      {/* Input */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && scan()}
              placeholder="Enter Ethereum address (0x...) or ENS name"
              className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500 font-mono"
            />
          </div>
          <button
            onClick={() => scan()}
            disabled={loading}
            className="bg-red-500 text-white px-5 py-3 rounded-xl font-medium text-sm hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Shield className="w-4 h-4" />}
            {loading ? "Scanning..." : "Scan"}
          </button>
        </div>

        {/* Quick demos */}
        <div className="mt-3 flex items-center gap-2 flex-wrap">
          <span className="text-xs text-slate-400">Try:</span>
          {DEMO_ADDRESSES.map((d) => (
            <button
              key={d.address}
              onClick={() => scan(d.address)}
              className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 px-2.5 py-1 rounded-md transition-colors"
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {loading && (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
          <Loader2 className="w-8 h-8 text-red-500 animate-spin mx-auto mb-3" />
          <p className="text-slate-500 text-sm">Scanning on-chain data…</p>
        </div>
      )}

      {result && riskCfg && (
        <div className="space-y-4">
          {/* Risk Score */}
          <div className={`rounded-2xl border p-6 ${riskCfg.bg} ${riskCfg.border}`}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-xs text-slate-500 mb-1">Scanned address</div>
                <a
                  href={`https://etherscan.io/address/${result.address}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm text-slate-700 hover:text-slate-900 flex items-center gap-1"
                >
                  {shortenAddress(result.address)}
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="text-right">
                <div className={`text-3xl font-bold ${riskCfg.color}`}>{result.riskScore}/100</div>
                <div className={`text-sm font-medium ${riskCfg.color}`}>{riskCfg.label}</div>
              </div>
            </div>
            <div className="h-2 bg-white/60 rounded-full overflow-hidden mb-4">
              <div
                className={`h-full rounded-full transition-all duration-700 ${riskCfg.bar}`}
                style={{ width: `${result.riskScore}%` }}
              />
            </div>
            <div className="space-y-1.5">
              {result.riskFactors.map((f) => (
                <div key={f} className="flex items-start gap-2">
                  <Info className={`w-3.5 h-3.5 flex-shrink-0 mt-0.5 ${riskCfg.color}`} />
                  <span className="text-xs text-slate-700">{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Balance", value: result.balanceEth + " ETH" },
              { label: "≈ USD", value: result.balanceUsd },
              { label: "Total Txs", value: result.txCount.toLocaleString() },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-xl border border-slate-200 p-4 text-center">
                <div className="text-lg font-semibold text-slate-900">{s.value}</div>
                <div className="text-xs text-slate-400 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Recent Transactions */}
          {result.recentTxs.length > 0 && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4 text-slate-400" />
                Recent Transactions
              </h3>
              <div className="space-y-2">
                {result.recentTxs.slice(0, 8).map((tx) => {
                  const isOutgoing = tx.from.toLowerCase() === result.address.toLowerCase();
                  const hasError = tx.isError === "1";
                  return (
                    <div
                      key={tx.hash}
                      className={`flex items-center justify-between p-3 rounded-lg text-sm ${
                        hasError ? "bg-red-50" : "bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${
                            hasError
                              ? "bg-red-100"
                              : isOutgoing
                              ? "bg-orange-100"
                              : "bg-green-100"
                          }`}
                        >
                          {hasError ? (
                            <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
                          ) : isOutgoing ? (
                            <ArrowUpRight className="w-3.5 h-3.5 text-orange-500" />
                          ) : (
                            <ArrowDownLeft className="w-3.5 h-3.5 text-green-500" />
                          )}
                        </div>
                        <div>
                          <a
                            href={`https://etherscan.io/tx/${tx.hash}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-xs text-slate-600 hover:text-slate-900 flex items-center gap-1"
                          >
                            {shortenHash(tx.hash)}
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                          <div className="text-xs text-slate-400">
                            {isOutgoing ? "To " : "From "}
                            <span className="font-mono">
                              {shortenAddress(isOutgoing ? tx.to : tx.from)}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div
                          className={`font-medium text-xs ${
                            hasError ? "text-red-500" : isOutgoing ? "text-orange-600" : "text-green-600"
                          }`}
                        >
                          {hasError ? "Failed" : (isOutgoing ? "−" : "+")}
                          {formatValue(tx.value)}
                        </div>
                        <div className="text-xs text-slate-400">{timeAgo(tx.timeStamp)}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-3 text-center">
                <a
                  href={`https://etherscan.io/address/${result.address}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-red-500 hover:text-red-700 flex items-center justify-center gap-1"
                >
                  View all on Etherscan <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          )}

          <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 flex items-start gap-3">
            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-slate-500">
              <strong className="text-slate-700">ChainSentry Pro</strong> adds continuous monitoring,
              instant alerts, counterparty reputation scoring, and mixer detection for this address.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
