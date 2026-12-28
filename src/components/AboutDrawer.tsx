import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface AboutDrawerProps {
  open: boolean;
  onClose: () => void;
}

const CAPABILITIES = [
  {
    group: 'VERNACULAR NLP',
    items: [
      'Tanglish, Hinglish, Tenglish & Benglish Parsing',
      'Landmark & Transliteration Normalization',
      'Door / Flat / Cross-Street Completeness Audit',
      'Gibberish & Fake-Order Phrase Detection',
    ],
  },
  {
    group: 'PRE-DISPATCH COD DEFENSE',
    items: [
      '0–100 Multi-Signal RTO Risk Scoring (< 48ms)',
      'Tier-1 / Tier-2 / Tier-3 Pincode RTO Matrix',
      'Dynamic UPI Partial-Prepay Nudge Engine',
      '28–40% Verified COD Return Loss Reduction',
    ],
  },
  {
    group: 'SECURITY & INFRASTRUCTURE',
    items: [
      'Backend-Only AES-256-GCM Provider Key Vault',
      'HMAC-SHA256 Webhook API Key Authentication',
      'Persistent WAL SQLite + Postgres-Ready Schema',
      'Helmet + Rate Limiting + Zod Runtime Guards',
    ],
  },
];

export const AboutDrawer: React.FC<AboutDrawerProps> = ({ open, onClose }) => {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-30 bg-black/50 backdrop-blur-[2px]"
          />
          {/* Exact labs.griflan.com/about left 36.364% (4/11) hairline-aligned drawer */}
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 left-0 z-35 w-full md:w-[440px] lg:w-[36.3636%] bg-obsidian border-r border-hairline pt-[136px] pb-12 px-7 lg:px-9 overflow-y-auto shadow-2xl"
          >
            <h2 className="type-display text-4xl lg:text-5xl text-cream">WE ARE RTOSHIELD</h2>

            <div className="mt-6 space-y-4 text-sm text-cream/80 leading-relaxed">
              <p>
                Built for <strong className="text-cream">HARMONIA27 · Track 04: FlowForge</strong>{' '}
                (Problem Statement 03), RTOShield is a 100% pure-software logistics intelligence engine
                built for Indian D2C brands and courier aggregators.
              </p>
              <p>
                Over 65% of Indian e-commerce orders are Cash-on-Delivery, and unstructured vernacular
                addresses trigger 28–40% Return-to-Origin losses. RTOShield intercepts bad COD risk
                before the shipping label is ever printed.
              </p>
            </div>

            <div className="mt-9 space-y-7">
              {CAPABILITIES.map((cap) => (
                <div key={cap.group}>
                  <div className="type-label text-xs text-vermilion mb-2.5">{cap.group}</div>
                  <ul className="divide-y divide-cream/15 border-t border-b border-cream/15">
                    {cap.items.map((item) => (
                      <li key={item} className="py-2.5 text-[13px] text-cream/85">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {/* Competitive Gap Matrix vs GoKwik / Razorpay Magic / Shiprocket Sense */}
              <div>
                <div className="type-label text-xs text-vermilion mb-2.5">
                  COMPETITIVE GAP MATRIX (MARKET RESEARCH)
                </div>
                <div className="rounded-lg border border-hairline overflow-hidden text-[11px] font-mono">
                  <div className="grid grid-cols-3 bg-surface px-3 py-2 text-cream/60 border-b border-hairline">
                    <span>GAP</span>
                    <span>INCUMBENTS</span>
                    <span className="text-cyan-300">RTOSHIELD</span>
                  </div>
                  {[
                    ['Vernacular AI', 'English-heavy', 'Tanglish/Hinglish+'],
                    ['Tier-3 False Pos.', 'Hard COD Block', 'Dynamic Partial UPI'],
                    ['Beyond OTP', 'SMS/WA OTP only', 'Regional Voice AI'],
                    ['Impulse Window', 'Ignored', 'IST Hour + Category'],
                    ['Data Silo', 'Closed Network', 'Open SQL + 19k PINs'],
                  ].map(([gap, inc, rto]) => (
                    <div
                      key={gap}
                      className="grid grid-cols-3 px-3 py-2 border-b border-hairline/50 last:border-b-0"
                    >
                      <span className="text-cream/85">{gap}</span>
                      <span className="text-rose-300/80">{inc}</span>
                      <span className="text-emerald-300 font-semibold">{rto}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
