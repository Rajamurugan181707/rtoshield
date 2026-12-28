import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  Send,
  IndianRupee,
  CheckCircle2,
  AlertTriangle,
  Cpu,
  Lock,
  MessageSquare,
  Copy,
  Check,
  Sparkles,
  Radar,
  Volume2,
  ShieldPlus,
} from 'lucide-react';
import { api } from '../lib/api';
import type { ScoreResponse } from '../types';

interface ScoreConsoleOverlayProps {
  open: boolean;
  onOrderScored: () => void;
}

const PRESETS = [
  {
    label: 'Tanglish · Madurai',
    customerName: 'Aravindhan K',
    phone: '9840123456',
    rawAddress: 'No 28/A, Meenakshi Kovil pakathula, West Masi Theru, 2nd madi, Madurai',
    pincode: '625001',
    codAmount: 1399,
  },
  {
    label: 'Hinglish · Patna (High RTO)',
    customerName: 'Deepak Kumar',
    phone: '9934567890',
    rawAddress: 'Bada mandir ke paas, gali number nai pata, station road call karo',
    pincode: '800001',
    codAmount: 4299,
  },
  {
    label: 'Metro · Bengaluru',
    customerName: 'Sneha Rao',
    phone: '9611998877',
    rawAddress: 'Flat 304, Prestige Palms, 80 Feet Road, Koramangala 4th Block',
    pincode: '560034',
    codAmount: 1599,
  },
];

// Exact labs.griflan.com/contact bottom-left rotating 3D wireframe latitude/longitude globe
const WireframeGlobeWidget: React.FC = () => {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, el.clientWidth / el.clientHeight, 0.1, 50);
    camera.position.z = 3.2;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(el.clientWidth, el.clientHeight);
    el.appendChild(renderer.domElement);

    const sphereGeom = new THREE.SphereGeometry(1.15, 22, 16);
    const wireGeom = new THREE.WireframeGeometry(sphereGeom);
    const wireMat = new THREE.LineBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.35 });
    const globe = new THREE.LineSegments(wireGeom, wireMat);
    scene.add(globe);

    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      globe.rotation.y += 0.004;
      globe.rotation.x = 0.28;
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      sphereGeom.dispose();
      wireGeom.dispose();
      wireMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={ref} className="w-52 h-52 opacity-85 pointer-events-none" aria-hidden="true" />;
};

export const ScoreConsoleOverlay: React.FC<ScoreConsoleOverlayProps> = ({ open, onOrderScored }) => {
  const [customerName, setCustomerName] = useState(PRESETS[1].customerName);
  const [phone, setPhone] = useState(PRESETS[1].phone);
  const [rawAddress, setRawAddress] = useState(PRESETS[1].rawAddress);
  const [pincode, setPincode] = useState(PRESETS[1].pincode);
  const [codAmount, setCodAmount] = useState(PRESETS[1].codAmount);
  const [category, setCategory] = useState<'fashion' | 'electronics' | 'beauty' | 'home' | 'other'>('fashion');
  const [lateNightSim, setLateNightSim] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ScoreResponse | null>(null);
  const [copiedNudge, setCopiedNudge] = useState(false);
  const [nudgeSent, setNudgeSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNudgeSent(false);
    setLoading(true);
    try {
      const res = await api.scoreOrder({
        customerName,
        phone,
        rawAddress,
        pincode,
        codAmount: Number(codAmount),
        category,
        orderHourIst: lateNightSim ? 2 : 14,
      });
      setResult(res);
      onOrderScored();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to score order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 18 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-35 bg-obsidian pt-[116px] overflow-y-auto"
        >
          {/* Exact labs.griflan.com/contact 3-column architectural hairline layout (4/11 + 6/11 + 1/11) */}
          <div className="min-h-full grid grid-cols-1 lg:grid-cols-11 relative">
            <div className="hidden lg:block pointer-events-none absolute inset-y-0 left-[36.3636%] w-px bg-hairline" />
            <div className="hidden lg:block pointer-events-none absolute inset-y-0 left-[90.909%] w-px bg-hairline" />

            {/* Left Column (4/11): Headline + Backend Sealed API Badge + 3D Wireframe Globe */}
            <div className="lg:col-span-4 p-7 lg:p-10 flex flex-col justify-between gap-6">
              <div>
                <span className="type-micro text-[10px] text-vermilion">
                  PRE-DISPATCH COD ENGINE · SERVER PROXY
                </span>
                <h2 className="type-display text-3xl lg:text-5xl mt-2">
                  STOP COD RTO BEFORE DISPATCH.
                </h2>
                <p className="text-sm text-cream/70 mt-4 leading-relaxed">
                  Paste any messy Tanglish, Hinglish, Telugu, or Bengali Indian address. The Express
                  backend normalizes landmarks, scores COD return risk, and logs to SQLite.
                </p>

                {/* Backend-Only Sealed API Key Status (Zero Client Exposure) */}
                <div className="mt-6 rounded-lg bg-surface border border-emerald-500/35 p-4 flex items-start gap-3">
                  <Lock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="type-micro text-[10px] text-emerald-300">
                      API KEY SEALED IN BACKEND .ENV
                    </div>
                    <p className="text-xs text-cream/65 mt-1">
                      All AI &amp; scoring credentials stay exclusively on the Express server. Zero API
                      keys are ever sent to or stored in the browser.
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {PRESETS.map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => {
                        setCustomerName(p.customerName);
                        setPhone(p.phone);
                        setRawAddress(p.rawAddress);
                        setPincode(p.pincode);
                        setCodAmount(p.codAmount);
                      }}
                      className="type-micro text-[10px] px-3 py-1.5 rounded border border-hairline bg-surface hover:border-vermilion text-cream/85 transition-colors"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="hidden lg:flex items-center justify-start -ml-4">
                <WireframeGlobeWidget />
              </div>
            </div>

            {/* Center Column (6/11): Minimal Architectural Form + Instant Result */}
            <div className="lg:col-span-6 p-7 lg:p-10 flex flex-col gap-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block type-micro text-[10px] text-cream/60 mb-1.5" htmlFor="ov-name">
                      CUSTOMER NAME *
                    </label>
                    <input
                      id="ov-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full rounded bg-transparent border border-hairline px-3.5 py-2.5 text-sm text-cream focus:border-vermilion focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block type-micro text-[10px] text-cream/60 mb-1.5" htmlFor="ov-phone">
                      PHONE (MASKED IN DB) *
                    </label>
                    <input
                      id="ov-phone"
                      type="text"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded bg-transparent border border-hairline px-3.5 py-2.5 text-sm text-cream focus:border-vermilion focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block type-micro text-[10px] text-cream/60 mb-1.5" htmlFor="ov-addr">
                    RAW VERNACULAR INDIAN ADDRESS *
                  </label>
                  <textarea
                    id="ov-addr"
                    rows={3}
                    required
                    value={rawAddress}
                    onChange={(e) => setRawAddress(e.target.value)}
                    className="w-full rounded bg-transparent border border-hairline px-3.5 py-2.5 text-sm text-cream focus:border-vermilion focus:outline-none resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block type-micro text-[10px] text-cream/60 mb-1.5" htmlFor="ov-pin">
                      6-DIGIT PINCODE *
                    </label>
                    <input
                      id="ov-pin"
                      type="text"
                      pattern="\d{6}"
                      maxLength={6}
                      required
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      className="w-full rounded bg-transparent border border-hairline px-3.5 py-2.5 text-sm font-mono text-cream focus:border-vermilion focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block type-micro text-[10px] text-cream/60 mb-1.5" htmlFor="ov-cod">
                      COD AMOUNT (INR) *
                    </label>
                    <div className="relative">
                      <IndianRupee className="w-3.5 h-3.5 text-cream/50 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        id="ov-cod"
                        type="number"
                        min={50}
                        max={200000}
                        required
                        value={codAmount}
                        onChange={(e) => setCodAmount(Number(e.target.value))}
                        className="w-full rounded bg-transparent border border-hairline pl-8 pr-3.5 py-2.5 text-sm font-mono text-cream focus:border-vermilion focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Product Category + Late-Night Impulse Window (Gap #2) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block type-micro text-[10px] text-cream/60 mb-1.5" htmlFor="ov-cat">
                      PRODUCT CATEGORY (IMPULSE FACTOR)
                    </label>
                    <select
                      id="ov-cat"
                      value={category}
                      onChange={(e) =>
                        setCategory(e.target.value as 'fashion' | 'electronics' | 'beauty' | 'home' | 'other')
                      }
                      className="w-full rounded bg-obsidian border border-hairline px-3 py-2.5 text-xs font-mono text-cream focus:border-vermilion focus:outline-none"
                    >
                      <option value="fashion">Fashion / Apparel (+10 Impulse)</option>
                      <option value="electronics">Electronics (+8 Remorse)</option>
                      <option value="beauty">Beauty &amp; Personal Care (+5)</option>
                      <option value="home">Home &amp; Essentials (-3 Safe)</option>
                      <option value="other">General Merchandise</option>
                    </select>
                  </div>
                  <div className="flex items-end">
                    <button
                      type="button"
                      onClick={() => setLateNightSim((v) => !v)}
                      className={`w-full rounded border px-3 py-2.5 type-micro text-[10px] transition-colors ${
                        lateNightSim
                          ? 'border-amber-400 bg-amber-400/15 text-amber-200 font-bold'
                          : 'border-hairline bg-obsidian text-cream/70 hover:border-cream/40'
                      }`}
                    >
                      {lateNightSim ? 'LATE-NIGHT IMPULSE (02:00 IST) ON' : 'DAYTIME ORDER (14:00 IST)'}
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="rounded border border-rose-500/60 bg-rose-500/15 px-3.5 py-2 text-xs text-rose-300">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-lg bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 hover:brightness-110 disabled:opacity-60 py-3.5 px-5 text-obsidian font-display font-extrabold text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-[0_0_28px_rgba(34,211,238,0.28)]"
                >
                  <Send className="w-4 h-4" />
                  {loading ? 'Evaluating on Backend...' : 'Score COD Risk & Normalize Address'}
                </button>
              </form>

              {result && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl bg-surface border border-hairline p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
                    <div>
                      <span className="font-mono text-xs text-cream/60">{result.orderRef}</span>
                      <div className="font-display font-bold text-lg text-cream mt-0.5">
                        {result.recommendedAction}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="type-micro text-[9px] text-cream/55">RISK SCORE</div>
                      <div className="font-display font-black text-3xl text-vermilion tabular-nums">
                        {result.riskScore}/100 · {result.riskTier}
                      </div>
                    </div>
                  </div>

                  <div className="rounded bg-obsidian border border-hairline p-3.5">
                    <div className="flex items-center justify-between text-[10px] font-mono text-vermilion mb-1">
                      <span>NORMALIZED ISO-IN ADDRESS</span>
                      <span className="text-cream/60">{result.detectedLanguage}</span>
                    </div>
                    <p className="text-sm text-cream font-medium">{result.normalizedAddress}</p>

                    {/* Feature 3: Visual Vernacular Token Diff Highlighter */}
                    {result.tokenDiffs && result.tokenDiffs.length > 0 && (
                      <div className="mt-3 pt-2.5 border-t border-hairline/70 flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 type-micro text-[9px] text-cyan-300">
                          <Sparkles className="w-3 h-3" />
                          NLP DIFFS:
                        </span>
                        {result.tokenDiffs.map((d, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1.5 rounded-full bg-surface border border-cyan-400/35 px-2.5 py-0.5 text-[11px] font-mono"
                          >
                            <span className="text-rose-300 line-through">{d.from}</span>
                            <span className="text-cream/40">→</span>
                            <span className="text-emerald-300 font-semibold">{d.to}</span>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Feature 2: Privacy-Preserving Phone Velocity & Serial-RTO Radar */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    <div className="rounded bg-obsidian border border-hairline p-3">
                      <div className="type-micro text-[9px] text-cream/50">SAVED</div>
                      <div className="font-mono font-bold text-emerald-300 mt-1">
                        ₹{result.estimatedSavingsInr}
                      </div>
                    </div>
                    <div className="rounded bg-obsidian border border-hairline p-3">
                      <div className="type-micro text-[9px] text-cream/50">LATENCY</div>
                      <div className="font-mono font-bold text-cream mt-1">{result.latencyMs}ms</div>
                    </div>
                    <div className="rounded bg-obsidian border border-hairline p-3">
                      <div className="type-micro text-[9px] text-cream/50 flex items-center gap-1">
                        <Radar className="w-3 h-3 text-vermilion" />
                        24H VELOCITY
                      </div>
                      <div className="font-mono font-bold text-cyan-300 mt-1">
                        {(result.phoneVelocityCount24h ?? 0) + 1} order(s)
                      </div>
                    </div>
                    <div className="rounded bg-obsidian border border-hairline p-3">
                      <div className="type-micro text-[9px] text-cream/50">ENGINE</div>
                      <div className="font-mono text-cream mt-1 truncate flex items-center gap-1">
                        <Cpu className="w-3 h-3 text-vermilion shrink-0" />
                        <span className="truncate">{result.aiEngine}</span>
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-1.5">
                    {result.signals.map((s, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-cream/80">
                        {result.riskScore >= 55 ? (
                          <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                        ) : (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        )}
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Gap #1 & #3: False-Positive Revenue Guard + Regional Voice-AI IVR Preview */}
                  {result.conversionSafePlan && (
                    <div className="rounded-lg bg-[#0a1326] border border-cyan-400/35 p-4 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 type-micro text-[10px] text-cyan-300">
                          <ShieldPlus className="w-4 h-4" />
                          FALSE-POSITIVE REVENUE GUARD · {result.conversionSafePlan.strategy}
                        </span>
                        <span className="font-mono text-[11px] text-emerald-300">
                          {result.conversionSafePlan.conversionRetentionPct}% Conv. Retained · ₹
                          {result.conversionSafePlan.revenueProtectedInr.toLocaleString('en-IN')} Protected
                        </span>
                      </div>
                      <p className="text-xs text-cream/85">{result.conversionSafePlan.headline}</p>
                    </div>
                  )}

                  {result.voiceAiScript && (
                    <div className="rounded-lg bg-[#110e24] border border-violet-500/35 p-4 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 type-micro text-[10px] text-purple-300">
                          <Volume2 className="w-4 h-4" />
                          REGIONAL VOICE-AI IVR ({result.voiceAiScript.language})
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                              window.speechSynthesis.cancel();
                              const utter = new SpeechSynthesisUtterance(result.voiceAiScript!.script);
                              utter.lang = result.voiceAiScript!.langCode;
                              utter.rate = 0.96;
                              window.speechSynthesis.speak(utter);
                            }
                          }}
                          className="inline-flex items-center gap-1 rounded bg-violet-500 text-white font-bold px-2.5 py-1 type-micro text-[9px] hover:brightness-110"
                        >
                          <Volume2 className="w-3 h-3" />
                          PLAY VOICE AI
                        </button>
                      </div>
                      <p className="text-xs text-cream/80 italic leading-relaxed">
                        “{result.voiceAiScript.script}”
                      </p>
                    </div>
                  )}

                  {/* Feature 1: Auto-Localized Vernacular WhatsApp / UPI Nudge Generator */}
                  {result.whatsappNudge && (
                    <div className="rounded-lg bg-[#07131f] border border-emerald-500/35 p-4 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-emerald-300">
                          <MessageSquare className="w-4 h-4" />
                          <span className="type-micro text-[10px]">
                            WHATSAPP + ₹{result.whatsappNudge.upiAmountInr} UPI NUDGE ({result.whatsappNudge.language})
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={async () => {
                              await navigator.clipboard.writeText(result.whatsappNudge!.message);
                              setCopiedNudge(true);
                              setTimeout(() => setCopiedNudge(false), 1800);
                            }}
                            className="inline-flex items-center gap-1 rounded border border-hairline px-2.5 py-1 type-micro text-[9px] text-cream hover:border-vermilion"
                          >
                            {copiedNudge ? <Check className="w-3 h-3 text-emerald-300" /> : <Copy className="w-3 h-3" />}
                            {copiedNudge ? 'COPIED' : 'COPY'}
                          </button>
                          <button
                            type="button"
                            disabled={nudgeSent}
                            onClick={async () => {
                              await api.sendWhatsAppNudge(result.id);
                              setNudgeSent(true);
                              onOrderScored();
                            }}
                            className="inline-flex items-center gap-1 rounded bg-emerald-400 text-obsidian font-bold px-2.5 py-1 type-micro text-[9px] hover:brightness-110 disabled:opacity-65"
                          >
                            {nudgeSent ? 'NUDGE LOGGED ✓' : 'SEND WHATSAPP NUDGE'}
                          </button>
                        </div>
                      </div>
                      <p className="text-xs text-cream/85 leading-relaxed font-mono bg-obsidian/70 rounded p-2.5 border border-hairline/60">
                        {result.whatsappNudge.message}
                      </p>
                    </div>
                  )}
                </motion.div>
              )}
            </div>

            {/* Right Rail (1/11): Exact labs.griflan.com/contact bottom micro-tagline */}
            <div className="hidden lg:flex lg:col-span-1 flex-col justify-end items-center p-4 pb-8 text-center">
              <ShieldCheck className="w-5 h-5 text-vermilion mb-3" />
              <span className="type-micro text-[9px] text-cream/50 leading-relaxed">
                FOR D2C BRANDS CUTTING COD RTO LOSS
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
