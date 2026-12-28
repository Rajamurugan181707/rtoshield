import React from 'react';
import { ShieldCheck, Activity, MapPin, CheckCircle2, BarChart3, Languages } from 'lucide-react';
import { VantaBackdrop } from './VantaBackdrop';
import type { AnalyticsResponse, SecurityStatusResponse } from '../types';

interface SecurityAnalyticsSectionProps {
  analytics: AnalyticsResponse | null;
  security: SecurityStatusResponse | null;
}

export const SecurityAnalyticsSection: React.FC<SecurityAnalyticsSectionProps> = ({
  analytics,
  security,
}) => {
  return (
    <section
      id="analytics-vanta"
      className="relative border-t border-hairline overflow-hidden py-20 lg:py-28 px-5 lg:px-10"
    >
      {/* Vanta.js Interactive WebGL Network Effect Backdrop */}
      <VantaBackdrop className="absolute inset-0 z-0 opacity-45" />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-obsidian/85 via-obsidian/70 to-obsidian/95 pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto space-y-16">
        {/* Analytics KPIs + Pincode Heatmap */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-hairline pb-8 mb-10">
            <div>
              <span className="type-micro text-[11px] text-vermilion">
                04 · VANTA WEBGL TELEMETRY &amp; PINCODE HEATMAP
              </span>
              <h2 className="type-display text-4xl lg:text-6xl text-cream mt-2">
                RTO Impact &amp; Risk Intelligence
              </h2>
            </div>
            <div className="type-micro text-[11px] text-cream/60">
              LIVE SQL AGGREGATIONS · UPDATED IN REAL TIME
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            <div className="rounded-xl bg-obsidian/80 backdrop-blur-md border border-hairline p-5">
              <div className="type-micro text-[10px] text-cream/55">ORDERS SCORED</div>
              <div className="font-display font-extrabold text-4xl text-cream mt-2 tabular-nums">
                {analytics?.summary.totalOrders ?? 0}
              </div>
            </div>
            <div className="rounded-xl bg-obsidian/80 backdrop-blur-md border border-hairline p-5">
              <div className="type-micro text-[10px] text-cream/55">HIGH-RISK INTERCEPTED</div>
              <div className="font-display font-extrabold text-4xl text-vermilion mt-2 tabular-nums">
                {analytics?.summary.highRiskBlocked ?? 0}
              </div>
            </div>
            <div className="rounded-xl bg-obsidian/80 backdrop-blur-md border border-hairline p-5">
              <div className="type-micro text-[10px] text-cream/55">EST. RTO LOSS SAVED</div>
              <div className="font-display font-extrabold text-4xl text-emerald-300 mt-2 tabular-nums">
                ₹{(analytics?.summary.totalSavingsInr ?? 0).toLocaleString('en-IN')}
              </div>
            </div>
            <div className="rounded-xl bg-obsidian/80 backdrop-blur-md border border-hairline p-5">
              <div className="type-micro text-[10px] text-cream/55">AVG ADDRESS QUALITY</div>
              <div className="font-display font-extrabold text-4xl text-cream mt-2 tabular-nums">
                {analytics?.summary.avgAddressQuality ?? 0}
                <span className="text-lg text-cream/45">/100</span>
              </div>
            </div>
          </div>

          {/* Feature 5: Interactive Risk-Tier Distribution & Vernacular Language RTO Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
            <div className="rounded-xl bg-obsidian/80 backdrop-blur-md border border-hairline p-6">
              <div className="flex items-center gap-2 mb-5">
                <BarChart3 className="w-4 h-4 text-vermilion" />
                <span className="type-micro text-[11px] text-cream">
                  COD RISK TIER DISTRIBUTION (LIVE SQL)
                </span>
              </div>
              <div className="space-y-3.5">
                {(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'] as const).map((tier) => {
                  const found = analytics?.byTier.find((t) => t.tier === tier);
                  const count = found?.count ?? 0;
                  const total = Math.max(1, analytics?.summary.totalOrders ?? 1);
                  const pct = Math.round((count / total) * 100);
                  const barColor =
                    tier === 'CRITICAL'
                      ? 'bg-rose-500'
                      : tier === 'HIGH'
                      ? 'bg-orange-400'
                      : tier === 'MEDIUM'
                      ? 'bg-amber-400'
                      : 'bg-emerald-400';
                  return (
                    <div key={tier}>
                      <div className="flex justify-between text-xs font-mono mb-1">
                        <span className="text-cream/80">{tier}</span>
                        <span className="text-cream">
                          {count} orders ({pct}%)
                        </span>
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-surface overflow-hidden border border-hairline/60">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl bg-obsidian/80 backdrop-blur-md border border-hairline p-6">
              <div className="flex items-center gap-2 mb-5">
                <Languages className="w-4 h-4 text-violetai" />
                <span className="type-micro text-[11px] text-cream">
                  VERNACULAR LANGUAGE AVG COD RISK SCORE
                </span>
              </div>
              <div className="space-y-3.5">
                {(analytics?.byLanguage || []).slice(0, 6).map((lang) => (
                  <div key={lang.language}>
                    <div className="flex justify-between text-xs font-mono mb-1">
                      <span className="text-cream/85 truncate pr-2">{lang.language}</span>
                      <span className="text-cyan-300 shrink-0">
                        {lang.avgRisk}/100 · {lang.count} orders
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-surface overflow-hidden border border-hairline/60">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 transition-all duration-500"
                        style={{ width: `${Math.min(100, Math.round(lang.avgRisk))}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* High-Risk Pincode Profiles */}
          <div className="rounded-xl bg-obsidian/80 backdrop-blur-md border border-hairline p-6">
            <div className="flex items-center gap-2 mb-5">
              <MapPin className="w-4 h-4 text-vermilion" />
              <span className="type-micro text-[11px] text-cream">
                TOP HIGH-RTO INDIAN PINCODE PROFILES (SQLITE `PINCODE_PROFILES`)
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {(analytics?.topRiskyPincodes || []).map((pin) => (
                <div
                  key={pin.pincode}
                  className="rounded-lg bg-surface/90 border border-hairline/80 p-4 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-semibold text-cream">{pin.pincode}</span>
                    <span className="type-micro text-[9px] px-2 py-0.5 rounded bg-vermilion/20 text-vermilion">
                      {pin.zone_tier}
                    </span>
                  </div>
                  <div className="text-xs text-cream/70 mt-1">
                    {pin.city}, {pin.state}
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-hairline/60 flex items-center justify-between">
                    <span className="type-micro text-[9px] text-cream/50">HIST. RTO</span>
                    <span className="font-mono text-sm font-bold text-vermilion">
                      {pin.historical_rto_rate}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Security Audit Panel */}
        <div id="security-panel" className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
          <div className="lg:col-span-6 rounded-xl bg-obsidian/85 backdrop-blur-md border border-hairline p-6">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <span className="type-micro text-[11px] text-cream">
                  VIBE-SECURITY HARDENING CHECKLIST
                </span>
              </div>
              <span className="type-micro text-[10px] px-2.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/40">
                {security?.posture || 'HARDENED'}
              </span>
            </div>

            <ul className="space-y-2.5">
              {(security?.checks || []).map((check) => (
                <li
                  key={check.id}
                  className="flex items-center justify-between gap-3 rounded-lg bg-surface/85 border border-hairline/70 px-3.5 py-2.5 text-xs"
                >
                  <span className="text-cream/85">{check.label}</span>
                  <span className="flex items-center gap-1 font-mono text-[10px] text-emerald-300 shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {check.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 rounded-xl bg-obsidian/85 backdrop-blur-md border border-hairline p-6">
            <div className="flex items-center gap-2 mb-5">
              <Activity className="w-5 h-5 text-vermilion" />
              <span className="type-micro text-[11px] text-cream">
                REAL-TIME BACKEND AUDIT TRAIL (`AUDIT_LOGS`)
              </span>
            </div>
            <div className="space-y-2 max-h-[310px] overflow-y-auto pr-1">
              {(security?.recentAuditLogs || []).map((log) => (
                <div
                  key={log.id}
                  className="rounded-lg bg-surface/85 border border-hairline/70 px-3.5 py-2.5 text-xs font-mono"
                >
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-vermilion font-semibold">{log.event_type}</span>
                    <span className="text-cream/45">{log.created_at}</span>
                  </div>
                  <div className="text-[11px] text-cream/75 mt-1 truncate">
                    actor={log.actor} · {JSON.stringify(log.details)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
