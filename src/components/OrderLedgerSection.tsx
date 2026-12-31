import React, { useEffect, useRef, useState } from 'react';
import { Database, Download, Search, Upload, FileSpreadsheet, Radio, Square, Zap } from 'lucide-react';
import { api } from '../lib/api';
import type { OrderItem } from '../types';

interface OrderLedgerSectionProps {
  orders: OrderItem[];
  tierFilter: string;
  searchQuery: string;
  onTierChange: (tier: string) => void;
  onSearchChange: (q: string) => void;
  onRefresh: () => void;
}

const TIERS = ['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'];

// Simple RFC-4180 aware CSV line splitter
function splitCsvLine(line: string): string[] {
  const result: string[] = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  result.push(cur.trim());
  return result;
}

export const OrderLedgerSection: React.FC<OrderLedgerSectionProps> = ({
  orders,
  tierFilter,
  searchQuery,
  onTierChange,
  onSearchChange,
  onRefresh,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [streaming, setStreaming] = useState(false);
  const [batchNotice, setBatchNotice] = useState<string | null>(null);
  const [batchError, setBatchError] = useState<string | null>(null);

  const fireOneWebhook = async () => {
    try {
      const res = await api.simulateWebhook();
      setBatchNotice(
        `Live Webhook (${res.source}): ${res.orderRef} · ${res.customerName} (${res.detectedLanguage}) scored ${res.riskScore}/100 [${res.riskTier}]`
      );
      onRefresh();
    } catch (err) {
      setBatchError(err instanceof Error ? err.message : 'Webhook simulation failed');
    }
  };

  useEffect(() => {
    if (!streaming) return;
    fireOneWebhook();
    const id = window.setInterval(fireOneWebhook, 3500);
    return () => window.clearInterval(id);
  }, [streaming]);

  const handleDownloadSampleCsv = () => {
    const sample = [
      'customer_name,phone,raw_address,pincode,cod_amount',
      '"Senthil Kumar","9840551122","No 19, Pillayar kovil pakathula, RS Puram, Coimbatore","641002",1650',
      '"Manish Verma","9934112233","Mandir ke paas gali number nai pata station road","800001",3799',
      '"Kavya Reddy","9701223344","Flat 501, Green Park Towers, Gachibowli, Hyderabad","500032",1299',
    ].join('\n');
    const blob = new Blob([sample], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rtoshield-sample-orders.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCsvUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBatchError(null);
    setBatchNotice(null);
    setUploading(true);

    try {
      const text = await file.text();
      const lines = text
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);
      if (lines.length < 2) {
        throw new Error('CSV must include a header row and at least 1 order row.');
      }

      const headers = splitCsvLine(lines[0]).map((h) => h.toLowerCase().replace(/[^a-z0-9]/g, ''));
      const idxName = headers.findIndex((h) => h.includes('name') || h.includes('customer'));
      const idxPhone = headers.findIndex((h) => h.includes('phone') || h.includes('mobile'));
      const idxAddr = headers.findIndex((h) => h.includes('address') || h.includes('addr'));
      const idxPin = headers.findIndex((h) => h.includes('pin') || h.includes('zip'));
      const idxCod = headers.findIndex((h) => h.includes('cod') || h.includes('amount') || h.includes('total'));

      if (idxAddr < 0 || idxPin < 0) {
        throw new Error('CSV needs at least address and pincode columns (download Sample CSV for format).');
      }

      const parsedOrders = lines.slice(1, 51).map((line, i) => {
        const cols = splitCsvLine(line);
        const pin = (cols[idxPin] || '').replace(/\D/g, '').slice(0, 6);
        const cod = Math.max(50, Math.round(Number((cols[idxCod] || '1299').replace(/[^\d.]/g, '')) || 1299));
        return {
          customerName: (idxName >= 0 ? cols[idxName] : '') || `CSV Buyer #${i + 1}`,
          phone: (idxPhone >= 0 ? cols[idxPhone] : '') || '9800000000',
          rawAddress: cols[idxAddr] || 'Unknown address',
          pincode: /^\d{6}$/.test(pin) ? pin : '600001',
          codAmount: Math.min(200000, cod),
        };
      });

      const res = await api.scoreBatch(parsedOrders);
      setBatchNotice(
        `Scored ${res.totalProcessed} real CSV orders (${res.highOrCritical} high/critical RTO intercepted · Est. ₹${res.totalSavingsInr.toLocaleString('en-IN')} saved).`
      );
      onRefresh();
    } catch (err) {
      setBatchError(err instanceof Error ? err.message : 'Failed to process CSV');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };
  const badgeColor = (tier: OrderItem['risk_tier']) => {
    switch (tier) {
      case 'CRITICAL':
        return 'bg-vermilion/20 text-vermilion border-vermilion/60';
      case 'HIGH':
        return 'bg-orange-500/20 text-orange-300 border-orange-400/50';
      case 'MEDIUM':
        return 'bg-amber-400/20 text-amber-200 border-amber-400/50';
      default:
        return 'bg-emerald-500/15 text-emerald-300 border-emerald-400/50';
    }
  };

  return (
    <section
      id="order-ledger"
      className="border-t border-hairline bg-obsidian py-20 lg:py-28 px-5 lg:px-10"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-hairline pb-8 mb-8">
          <div>
            <span className="type-micro text-[11px] text-vermilion">
              03 · PERSISTENT RELATIONAL DATABASE · NODE:SQLITE (WAL)
            </span>
            <h2 className="type-display text-4xl lg:text-6xl text-cream mt-2">
              Live COD Order Triage Ledger
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 text-xs text-cream/65">
            <div className="flex items-center gap-2 mr-1">
              <Database className="w-4 h-4 text-vermilion" />
              <span>{orders.length} Orders</span>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,text/csv"
              onChange={handleCsvUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => setStreaming((s) => !s)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 type-micro text-[10px] font-bold transition-all ${
                streaming
                  ? 'border-rose-400 bg-rose-500/20 text-rose-200 animate-pulse'
                  : 'border-cyan-400/50 bg-cyan-400/10 text-cyan-200 hover:border-cyan-300'
              }`}
            >
              {streaming ? <Square className="w-3 h-3" /> : <Radio className="w-3.5 h-3.5" />}
              {streaming ? 'STOP LIVE STREAM' : 'SIMULATE WEBHOOK STREAM'}
            </button>
            <button
              type="button"
              onClick={fireOneWebhook}
              className="inline-flex items-center gap-1.5 rounded-lg border border-hairline bg-surface hover:border-vermilion px-3 py-1.5 type-micro text-[10px] text-cream transition-colors"
            >
              <Zap className="w-3.5 h-3.5 text-vermilion" />
              FIRE 1 WEBHOOK
            </button>
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500 px-3.5 py-1.5 type-micro text-[10px] font-bold text-obsidian hover:brightness-110 transition-all"
            >
              <Upload className="w-3.5 h-3.5" />
              {uploading ? 'SCORING CSV...' : 'UPLOAD REAL CSV'}
            </button>
            <button
              type="button"
              onClick={handleDownloadSampleCsv}
              className="inline-flex items-center gap-1.5 rounded-lg border border-hairline bg-surface hover:border-vermilion px-3 py-1.5 type-micro text-[10px] text-cream transition-colors"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-vermilion" />
              SAMPLE CSV
            </button>
            <a
              href="/api/orders/export.csv"
              download="rtoshield-orders.csv"
              className="inline-flex items-center gap-1.5 rounded-lg border border-hairline bg-surface hover:border-vermilion px-3 py-1.5 type-micro text-[10px] text-cream transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-vermilion" />
              EXPORT SAFE CSV
            </a>
          </div>
        </div>

        {batchNotice && (
          <div className="mb-5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300">
            {batchNotice}
          </div>
        )}
        {batchError && (
          <div className="mb-5 rounded-lg border border-rose-500/50 bg-rose-500/10 px-4 py-3 text-xs text-rose-300">
            {batchError}
          </div>
        )}

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap gap-2">
            {TIERS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => onTierChange(t)}
                className={`type-micro text-[10px] px-3.5 py-2 rounded border transition-colors ${
                  tierFilter === t
                    ? 'bg-vermilion text-obsidian font-bold border-vermilion'
                    : 'bg-surface text-cream/70 border-hairline hover:border-cream/40'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-cream/45 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search pincode, city, order ref..."
              className="w-full rounded bg-surface border border-hairline pl-9 pr-3.5 py-2 text-xs text-cream focus:border-vermilion focus:outline-none"
            />
          </div>
        </div>

        {/* Orders Table */}
        <div className="overflow-x-auto rounded-xl border border-hairline bg-surface">
          <table className="w-full text-left text-xs">
            <thead className="bg-obsidian border-b border-hairline text-cream/55 type-micro text-[10px]">
              <tr>
                <th className="px-4 py-3.5">ORDER / CUSTOMER</th>
                <th className="px-4 py-3.5">RAW → NORMALIZED ADDRESS</th>
                <th className="px-4 py-3.5">PINCODE / LANG</th>
                <th className="px-4 py-3.5">COD (₹)</th>
                <th className="px-4 py-3.5">RISK</th>
                <th className="px-4 py-3.5">DISPATCH DECISION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline/60">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-obsidian/45 transition-colors">
                  <td className="px-4 py-4 align-top whitespace-nowrap">
                    <div className="font-mono text-cream font-semibold">{order.order_ref}</div>
                    <div className="text-cream/75 mt-0.5">{order.customer_name}</div>
                    <div className="text-[10px] font-mono text-cream/45">{order.phone_masked}</div>
                  </td>
                  <td className="px-4 py-4 align-top max-w-md">
                    <div className="text-cream/55 line-through text-[11px]">{order.raw_address}</div>
                    <div className="text-cream font-medium mt-1 leading-snug">
                      {order.normalized_address}
                    </div>
                  </td>
                  <td className="px-4 py-4 align-top whitespace-nowrap">
                    <div className="font-mono text-cream">{order.pincode}</div>
                    <div className="text-cream/65">{order.city}</div>
                    <span className="inline-block mt-1 type-micro text-[9px] px-1.5 py-0.5 rounded bg-obsidian border border-hairline text-cream/70">
                      {order.detected_language}
                    </span>
                  </td>
                  <td className="px-4 py-4 align-top font-mono text-cream whitespace-nowrap">
                    ₹{order.cod_amount.toLocaleString('en-IN')}
                    {order.estimated_savings_inr > 0 && (
                      <div className="text-[10px] text-emerald-300 mt-0.5">
                        Saves ₹{order.estimated_savings_inr}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-4 align-top whitespace-nowrap">
                    <span
                      className={`inline-block type-micro text-[10px] px-2 py-0.5 rounded border ${badgeColor(
                        order.risk_tier
                      )}`}
                    >
                      {order.risk_score} · {order.risk_tier}
                    </span>
                  </td>
                  <td className="px-4 py-4 align-top whitespace-nowrap">
                    <select
                      aria-label={`Dispatch status for ${order.order_ref}`}
                      value={order.status}
                      onChange={async (e) => {
                        try {
                          await api.updateOrderStatus(order.id, e.target.value as OrderItem['status']);
                          onRefresh();
                        } catch (err) {
                          setBatchError(err instanceof Error ? err.message : 'Status change failed');
                        }
                      }}
                      className="rounded bg-obsidian border border-hairline px-2.5 py-1.5 text-[11px] font-mono text-cream focus:border-vermilion focus:outline-none"
                    >
                      <option value="CLEARED">CLEARED</option>
                      <option value="HOLD_VERIFY">HOLD_VERIFY</option>
                      <option value="PREPAID_NUDGE">PREPAID_NUDGE</option>
                      <option value="BLOCKED">BLOCKED</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
