"use client";

import { useState } from "react";
import {
  Shield,
  AlertTriangle,
  TrendingDown,
  Bell,
  ArrowRight,
  CheckCircle,
  Zap,
  Eye,
  Lock,
  BarChart2,
  ChevronRight,
  ExternalLink,
  Activity,
} from "lucide-react";
import AddressChecker from "@/components/AddressChecker";

const INCIDENTS = [
  {
    protocol: "Drift Protocol",
    amount: "$280M",
    date: "Apr 17, 2026",
    type: "Reentrancy exploit",
    chain: "Solana",
    severity: "critical",
  },
  {
    protocol: "Grinex Exchange",
    amount: "$14M",
    date: "Apr 17, 2026",
    type: "Hot wallet compromise",
    chain: "Ethereum",
    severity: "high",
  },
  {
    protocol: "Radiant Capital",
    amount: "$53M",
    date: "Mar 2026",
    type: "Flash loan attack",
    chain: "Arbitrum",
    severity: "critical",
  },
  {
    protocol: "Bybit Bridge",
    amount: "$1.5B",
    date: "Feb 2025",
    type: "Multisig key compromise",
    chain: "Ethereum",
    severity: "critical",
  },
];

const FEATURES = [
  {
    icon: Eye,
    title: "Real-Time Address Monitoring",
    description:
      "Watch any Ethereum address 24/7. Instant alerts on unusual outflows, new contract interactions, and large transfers.",
  },
  {
    icon: AlertTriangle,
    title: "Threat Intelligence Feed",
    description:
      "Live feed of exploited addresses, sanctioned wallets, and mixer interactions sourced from 12+ security databases.",
  },
  {
    icon: BarChart2,
    title: "Risk Scoring Engine",
    description:
      "Proprietary on-chain risk score (0–100) factoring transaction velocity, counterparty reputation, and behavioral anomalies.",
  },
  {
    icon: Bell,
    title: "Multi-Channel Alerts",
    description:
      "Slack, Telegram, PagerDuty, and email. Set thresholds by amount, risk score, or specific contract interaction.",
  },
  {
    icon: Lock,
    title: "Protocol Vault Tracking",
    description:
      "Monitor DeFi protocol TVL movements in real-time. Detect suspicious drains before on-chain confirmation.",
  },
  {
    icon: Zap,
    title: "Incident Response Playbooks",
    description:
      "Pre-built response workflows for common attack vectors. One-click pause integrations for Pausable contracts.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Add your addresses",
    description:
      "Paste any Ethereum, Solana, or EVM-compatible address — wallets, multisigs, or protocol contracts.",
  },
  {
    step: "02",
    title: "Set alert thresholds",
    description:
      "Define what matters: large transfers, new counterparties, risk score spikes, or TVL drops.",
  },
  {
    step: "03",
    title: "Monitor in real-time",
    description:
      "ChainSentry watches every block. You get alerts before hackers can bridge and swap.",
  },
];

const PLANS = [
  {
    name: "Starter",
    price: "$49",
    period: "/mo",
    description: "For individual traders and small treasuries",
    features: [
      "5 monitored addresses",
      "Email & Telegram alerts",
      "Risk scoring",
      "7-day transaction history",
      "Community threat feed",
    ],
    cta: "Start free trial",
    highlighted: false,
  },
  {
    name: "Protocol",
    price: "$299",
    period: "/mo",
    description: "For DeFi teams and protocol treasuries",
    features: [
      "Unlimited addresses",
      "All alert channels + PagerDuty",
      "Custom risk rules",
      "90-day full history",
      "Priority threat intelligence",
      "Incident response playbooks",
      "API access (10k calls/mo)",
    ],
    cta: "Start free trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For exchanges, custodians, and institutions",
    features: [
      "Unlimited everything",
      "Dedicated threat analyst",
      "SLA: 15-second alert latency",
      "Private threat intelligence",
      "Custom integrations",
      "Compliance reporting",
      "SSO + audit logs",
    ],
    cta: "Contact sales",
    highlighted: false,
  },
];

export default function Home() {
  const [email, setEmail] = useState("");

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-slate-900 text-lg">ChainSentry</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-slate-600">
            <a href="#features" className="hover:text-slate-900 transition-colors">Features</a>
            <a href="#incidents" className="hover:text-slate-900 transition-colors">Live Incidents</a>
            <a href="#how-it-works" className="hover:text-slate-900 transition-colors">How it works</a>
            <a href="#pricing" className="hover:text-slate-900 transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <button className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
              Sign in
            </button>
            <button className="bg-red-500 text-white text-sm px-4 py-2 rounded-lg hover:bg-red-600 transition-colors">
              Start monitoring
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-red-50 text-red-700 text-xs font-medium px-3 py-1.5 rounded-full mb-6 border border-red-100">
            <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
            $294M stolen in on-chain hacks this week alone
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight mb-6">
            Blockchain security
            <br />
            <span className="text-red-500">before the drain happens</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            ChainSentry monitors your on-chain addresses, protocol contracts, and treasury wallets in real-time — 
            alerting your team seconds after suspicious activity begins, not hours after the funds are gone.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer">
              <span className="font-medium">Start monitoring free</span>
              <ArrowRight className="w-4 h-4" />
            </div>
            <a
              href="#checker"
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors px-6 py-3"
            >
              <Activity className="w-4 h-4" />
              <span>Try live address scanner</span>
            </a>
          </div>
          <div className="mt-10 flex items-center justify-center gap-8 text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              No credit card required
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              14-day free trial
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              &lt;30s alert latency
            </div>
          </div>
        </div>
      </section>

      {/* Stat Banner */}
      <section className="bg-slate-900 py-12 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "$4.2B", label: "Lost to hacks in 2025" },
            { value: "847ms", label: "Avg alert latency" },
            { value: "12,000+", label: "Addresses monitored" },
            { value: "99.98%", label: "Uptime SLA" },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-bold text-white mb-1">{s.value}</div>
              <div className="text-sm text-slate-400">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Live Incidents */}
      <section id="incidents" className="py-20 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-red-600 text-sm font-medium mb-4">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              Live threat feed
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Recent on-chain incidents</h2>
            <p className="text-slate-500">
              These protocols didn&apos;t have ChainSentry. Would you know in time?
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {INCIDENTS.map((inc) => (
              <div
                key={inc.protocol}
                className="bg-white rounded-2xl border border-slate-200 p-6 hover:border-red-200 hover:shadow-md transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-slate-900">{inc.protocol}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">{inc.date} · {inc.chain}</p>
                  </div>
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full ${
                      inc.severity === "critical"
                        ? "bg-red-100 text-red-700"
                        : "bg-orange-100 text-orange-700"
                    }`}
                  >
                    {inc.severity}
                  </span>
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-2xl font-bold text-red-500">{inc.amount}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{inc.type}</div>
                  </div>
                  <TrendingDown className="w-8 h-8 text-red-200" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Address Checker */}
      <section id="checker" className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">
              Live address risk scanner
            </h2>
            <p className="text-slate-500">
              Enter any Ethereum address to see its real-time balance, recent transactions,
              and risk assessment — powered by live on-chain data.
            </p>
          </div>
          <AddressChecker />
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">
              Complete on-chain protection
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Built for DeFi protocols, DAO treasuries, institutional custodians, and anyone
              with meaningful on-chain assets to protect.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="bg-white rounded-2xl border border-slate-200 p-6 hover:border-slate-300 hover:shadow-sm transition-all"
              >
                <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5 text-red-500" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">
              From setup to protected in 5 minutes
            </h2>
          </div>
          <div className="space-y-8">
            {STEPS.map((s, i) => (
              <div key={s.step} className="flex items-start gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-red-500 text-white rounded-xl flex items-center justify-center font-bold text-lg">
                  {s.step}
                </div>
                <div className="pt-2">
                  <h3 className="font-semibold text-slate-900 text-lg mb-1">{s.title}</h3>
                  <p className="text-slate-500">{s.description}</p>
                </div>
                {i < STEPS.length - 1 && (
                  <div className="hidden md:block flex-shrink-0 ml-auto">
                    <ChevronRight className="w-5 h-5 text-slate-300 mt-3" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Simple, transparent pricing</h2>
            <p className="text-slate-500">
              One hack pays for years of monitoring. Choose the plan that fits your exposure.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-8 flex flex-col ${
                  plan.highlighted
                    ? "bg-slate-900 text-white border border-slate-800 shadow-xl scale-105"
                    : "bg-white border border-slate-200"
                }`}
              >
                <div className="mb-6">
                  <h3
                    className={`font-semibold text-lg mb-1 ${
                      plan.highlighted ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <p
                    className={`text-sm mb-4 ${
                      plan.highlighted ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    {plan.description}
                  </p>
                  <div className="flex items-baseline gap-1">
                    <span
                      className={`text-4xl font-bold ${
                        plan.highlighted ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {plan.price}
                    </span>
                    <span
                      className={`text-sm ${
                        plan.highlighted ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      {plan.period}
                    </span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle
                        className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                          plan.highlighted ? "text-red-400" : "text-green-500"
                        }`}
                      />
                      <span
                        className={`text-sm ${
                          plan.highlighted ? "text-slate-300" : "text-slate-600"
                        }`}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 rounded-xl font-medium text-sm transition-colors ${
                    plan.highlighted
                      ? "bg-red-500 text-white hover:bg-red-600"
                      : "bg-slate-100 text-slate-900 hover:bg-slate-200"
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Don&apos;t wait for your incident report
          </h2>
          <p className="text-slate-500 mb-8 text-lg">
            The Drift Protocol hack drained $280M in 23 minutes. ChainSentry users get alerts in under a second.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@protocol.com"
              className="border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 w-full sm:w-72"
            />
            <button className="bg-red-500 text-white px-6 py-3 rounded-xl font-medium text-sm hover:bg-red-600 transition-colors whitespace-nowrap flex items-center gap-2">
              Start monitoring free
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-slate-400 mt-3">14-day free trial. No credit card required.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-10 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-red-500 rounded-lg flex items-center justify-center">
              <Shield className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-semibold text-slate-900">ChainSentry</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-slate-400">
            <a href="#" className="hover:text-slate-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-600 transition-colors">Terms</a>
            <a href="#" className="hover:text-slate-600 transition-colors flex items-center gap-1">
              Status <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <p className="text-sm text-slate-400">© 2026 ChainSentry, Inc.</p>
        </div>
      </footer>
    </div>
  );
}
