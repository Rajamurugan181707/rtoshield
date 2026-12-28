import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator, IndianRupee, TrendingDown, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { VantaBackdrop } from './VantaBackdrop';
import type { ActiveView } from './GriflanHeader';

interface RtoCalculatorOverlayProps {
  open: boolean;
  onOpenView: (view: ActiveView) => void;
}

export const RtoCalculatorOverlay: React.FC<RtoCalculatorOverlayProps> = ({ open, onOpenView }) => {
  const [monthlyCodOrders, setMonthlyCodOrders] = useState(12000);
  const [avgOrderValue, setAvgOrderValue] = useState(1499);
  const [currentRtoPct, setCurrentRtoPct] = useState(32);
  const [costPerRto, setCostPerRto] = useState(185);
  const [reductionPct, setReductionPct] = useState(34); // RTOShield verified 28-40% cut

  const metrics = useMemo(() => {
    const monthlyRtoOrders = Math.round((monthlyCodOrders * currentRtoPct) / 100);
    const monthlyRtoLoss = monthlyRtoOrders * costPerRto;
    const annualRtoLoss = monthlyRtoLoss * 12;

    const ordersSavedMonthly = Math.round((monthlyRtoOrders * reductionPct) / 100);
    const monthlySavings = ordersSavedMonthly * costPerRto;
    const annualSavings = monthlySavings * 12;

    const newRtoPct = Number((currentRtoPct * (1 - reductionPct / 100)).toFixed(1));
    const workingCapitalFreed = Math.round(ordersSavedMonthly * avgOrderValue * 0.45);

    return {
      monthlyRtoOrders,
      monthlyRtoLoss,
      annualRtoLoss,
      ordersSavedMonthly,
      monthlySavings,
      annualSavings,
      newRtoPct,
      workingCapitalFreed,
    };
  }, [monthlyCodOrders, avgOrderValue, currentRtoPct, costPerRto, reductionPct]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-35 bg-obsidian pt-[116px] overflow-y-auto"
        >
          <div className="relative min-h-full py-12 px-5 lg:px-10">
            <VantaBackdrop className="absolute inset-0 z-0 opacity-35" />
            <div className="relative z-10 max-w-[1360px] mx-auto">
              <div className="flex flex-wrap items-end justify-between gap-6 border-b border-hairline pb-7 mb-9">
                <div>
                  <span className="type-micro text-[11px] text-vermilion">
                    PRE-DISPATCH ECONOMICS · CUTS 28–40% COD RTO LOSS
                  </span>
                  <h2 className="type-display text-3xl lg:text-5xl mt-2">
                    COD RTO Loss &amp; ROI Calculator
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenView('scorer')}
                  className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500 text-obsidian font-display font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 hover:brightness-110 transition-all"
                >
                  Test Live Order Scorer
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Sliders Panel (6 cols) */}
                <div className="lg:col-span-6 rounded-xl bg-surface/90 backdrop-blur-md border border-hairline p-6 lg:p-8 space-y-6">
                  <div className="flex items-center gap-2 text-vermilion">
                    <Calculator className="w-4 h-4" />
                    <span className="type-micro text-[10px]">CONFIGURE YOUR D2C COD VOLUME</span>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-2">
                      <span className="type-micro text-cream/70">MONTHLY COD ORDERS</span>
                      <span className="font-mono font-bold text-vermilion">
                        {monthlyCodOrders.toLocaleString('en-IN')} / mo
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1000}
                      max={100000}
                      step={1000}
                      value={monthlyCodOrders}
                      onChange={(e) => setMonthlyCodOrders(Number(e.target.value))}
                      className="w-full accent-cyan-400"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-2">
                      <span className="type-micro text-cream/70">AVERAGE COD ORDER VALUE (₹)</span>
                      <span className="font-mono font-bold text-cream">
                        ₹{avgOrderValue.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={400}
                      max={8000}
                      step={50}
                      value={avgOrderValue}
                      onChange={(e) => setAvgOrderValue(Number(e.target.value))}
                      className="w-full accent-cyan-400"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-2">
                      <span className="type-micro text-cream/70">CURRENT COD RTO RATE (%)</span>
                      <span className="font-mono font-bold text-rose-400">{currentRtoPct}%</span>
                    </div>
                    <input
                      type="range"
                      min={15}
                      max={50}
                      step={1}
                      value={currentRtoPct}
                      onChange={(e) => setCurrentRtoPct(Number(e.target.value))}
                      className="w-full accent-rose-400"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-2">
                      <span className="type-micro text-cream/70">
                        FORWARD + REVERSE SHIPPING + PACKAGING COST / RTO (₹)
                      </span>
                      <span className="font-mono font-bold text-cream">₹{costPerRto}</span>
                    </div>
                    <input
                      type="range"
                      min={90}
                      max={350}
                      step={5}
                      value={costPerRto}
                      onChange={(e) => setCostPerRto(Number(e.target.value))}
                      className="w-full accent-cyan-400"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-2">
                      <span className="type-micro text-cream/70">
                        RTOSHIELD RTO REDUCTION TARGET (28–40%)
                      </span>
                      <span className="font-mono font-bold text-emerald-300">-{reductionPct}%</span>
                    </div>
                    <input
                      type="range"
                      min={28}
                      max={40}
                      step={1}
                      value={reductionPct}
                      onChange={(e) => setReductionPct(Number(e.target.value))}
                      className="w-full accent-emerald-400"
                    />
                  </div>
                </div>

                {/* Live Savings Output Panel (6 cols) */}
                <div className="lg:col-span-6 flex flex-col gap-5">
                  <div className="rounded-xl bg-gradient-to-br from-[#0c1a2e] via-[#131432] to-[#0c1324] border border-cyan-400/40 p-7 shadow-[0_0_40px_rgba(34,211,238,0.16)]">
                    <div className="flex items-center gap-2 type-micro text-[10px] text-cyan-300">
                      <IndianRupee className="w-3.5 h-3.5" />
                      PROJECTED ANNUAL LOGISTICS SAVINGS
                    </div>
                    <div className="font-display font-black text-4xl lg:text-6xl glitter-text mt-2 tabular-nums">
                      ₹{(metrics.annualSavings / 100000).toFixed(2)} L
                    </div>
                    <div className="text-xs font-mono text-cream/70 mt-2">
                      ₹{metrics.annualSavings.toLocaleString('en-IN')} / year · ₹
                      {metrics.monthlySavings.toLocaleString('en-IN')} saved every month
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-xl bg-surface/90 border border-hairline p-5">
                      <div className="type-micro text-[10px] text-cream/55">RTO RATE DROP</div>
                      <div className="flex items-baseline gap-2 mt-2">
                        <span className="font-mono text-lg text-rose-400 line-through">
                          {currentRtoPct}%
                        </span>
                        <TrendingDown className="w-4 h-4 text-emerald-400" />
                        <span className="font-display font-black text-3xl text-emerald-300">
                          {metrics.newRtoPct}%
                        </span>
                      </div>
                      <div className="text-xs text-cream/60 mt-1">
                        {metrics.ordersSavedMonthly.toLocaleString('en-IN')} bad COD parcels stopped/mo
                      </div>
                    </div>

                    <div className="rounded-xl bg-surface/90 border border-hairline p-5">
                      <div className="type-micro text-[10px] text-cream/55">
                        WORKING CAPITAL FREED
                      </div>
                      <div className="font-display font-black text-3xl text-vermilion mt-2 tabular-nums">
                        ₹{(metrics.workingCapitalFreed / 100000).toFixed(1)} L
                      </div>
                      <div className="text-xs text-cream/60 mt-1">
                        Inventory no longer trapped in 14-day return transit
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl bg-surface/90 border border-hairline p-5 flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div className="text-xs text-cream/75 leading-relaxed">
                      Without pre-dispatch vernacular address validation, your store loses{' '}
                      <strong className="text-rose-300">
                        ₹{metrics.annualRtoLoss.toLocaleString('en-IN')}/year
                      </strong>{' '}
                      across{' '}
                      <strong className="text-cream">
                        {(metrics.monthlyRtoOrders * 12).toLocaleString('en-IN')} returned parcels
                      </strong>
                      . RTOShield intercepts high-risk COD orders in &lt;48ms with zero hardware.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
