import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { hashApiKey } from './crypto.ts';

const defaultDbPath = process.env.VERCEL ? '/tmp/rtoshield.db' : './data/rtoshield.db';
const dbPath = path.resolve(process.cwd(), process.env.DATABASE_PATH || defaultDbPath);
fs.mkdirSync(path.dirname(dbPath), { recursive: true });

export const db = new DatabaseSync(dbPath);

// Configure SQLite for reliability & concurrency
db.exec('PRAGMA journal_mode = WAL;');
db.exec('PRAGMA foreign_keys = ON;');
db.exec('PRAGMA busy_timeout = 5000;');

const schemaPath = path.resolve(process.cwd(), 'server', 'schema.sql');
const schemaSql = fs.readFileSync(schemaPath, 'utf8');
db.exec(schemaSql);

// Safe idempotent migration for privacy-preserving hashed phone velocity radar
try {
  db.exec('ALTER TABLE orders ADD COLUMN phone_hash TEXT;');
} catch {
  // Column already exists
}
try {
  db.exec('CREATE INDEX IF NOT EXISTS idx_orders_phone_hash ON orders(phone_hash);');
} catch {
  // Index already exists
}

export interface PincodeProfile {
  pincode: string;
  city: string;
  state: string;
  zone_tier: 'METRO' | 'TIER_2' | 'TIER_3' | 'RURAL';
  historical_rto_rate: number;
  avg_delivery_attempts: number;
  landmark_density: string;
}

export interface OrderRecord {
  id: number;
  order_ref: string;
  customer_name: string;
  phone_masked: string;
  raw_address: string;
  normalized_address: string;
  detected_language: string;
  pincode: string;
  city: string;
  state: string;
  cod_amount: number;
  address_quality_score: number;
  risk_score: number;
  risk_tier: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  recommended_action: string;
  status: 'CLEARED' | 'HOLD_VERIFY' | 'PREPAID_NUDGE' | 'BLOCKED';
  estimated_savings_inr: number;
  signals_json: string;
  ai_engine: string;
  created_at: string;
}

function seedDatabase(): void {
  const pinCount = db.prepare('SELECT COUNT(*) as count FROM pincode_profiles').get() as {
    count: number;
  };
  if (pinCount.count === 0) {
    const insertPin = db.prepare(`
      INSERT OR IGNORE INTO pincode_profiles
      (pincode, city, state, zone_tier, historical_rto_rate, avg_delivery_attempts, landmark_density)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    const profiles: Array<[string, string, string, string, number, number, string]> = [
      ['600001', 'Chennai', 'Tamil Nadu', 'METRO', 14.2, 1.2, 'HIGH'],
      ['560034', 'Bengaluru', 'Karnataka', 'METRO', 12.8, 1.1, 'HIGH'],
      ['400001', 'Mumbai', 'Maharashtra', 'METRO', 13.5, 1.2, 'HIGH'],
      ['110001', 'New Delhi', 'Delhi', 'METRO', 18.4, 1.4, 'HIGH'],
      ['500032', 'Hyderabad', 'Telangana', 'METRO', 15.1, 1.2, 'HIGH'],
      ['411001', 'Pune', 'Maharashtra', 'METRO', 14.9, 1.3, 'HIGH'],
      ['641001', 'Coimbatore', 'Tamil Nadu', 'TIER_2', 19.6, 1.5, 'MEDIUM'],
      ['625001', 'Madurai', 'Tamil Nadu', 'TIER_2', 23.4, 1.7, 'MEDIUM'],
      ['302001', 'Jaipur', 'Rajasthan', 'TIER_2', 27.8, 1.9, 'MEDIUM'],
      ['226001', 'Lucknow', 'Uttar Pradesh', 'TIER_2', 32.5, 2.1, 'MEDIUM'],
      ['395003', 'Surat', 'Gujarat', 'TIER_2', 24.1, 1.6, 'MEDIUM'],
      ['452001', 'Indore', 'Madhya Pradesh', 'TIER_2', 22.9, 1.6, 'MEDIUM'],
      ['682001', 'Kochi', 'Kerala', 'TIER_2', 16.4, 1.3, 'HIGH'],
      ['800001', 'Patna', 'Bihar', 'TIER_3', 38.6, 2.4, 'LOW'],
      ['208001', 'Kanpur', 'Uttar Pradesh', 'TIER_3', 36.2, 2.3, 'LOW'],
      ['834001', 'Ranchi', 'Jharkhand', 'TIER_3', 34.8, 2.2, 'LOW'],
      ['781001', 'Guwahati', 'Assam', 'TIER_3', 31.4, 2.1, 'LOW'],
      ['221001', 'Varanasi', 'Uttar Pradesh', 'TIER_3', 35.9, 2.3, 'LOW'],
    ];

    for (const row of profiles) {
      insertPin.run(...row);
    }
  }

  const orderCount = db.prepare('SELECT COUNT(*) as count FROM orders').get() as { count: number };
  if (orderCount.count === 0) {
    const insertOrder = db.prepare(`
      INSERT INTO orders (
        order_ref, customer_name, phone_masked, raw_address, normalized_address,
        detected_language, pincode, city, state, cod_amount, address_quality_score,
        risk_score, risk_tier, recommended_action, status, estimated_savings_inr, signals_json, ai_engine
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const sampleOrders = [
      [
        'RTO-2026-9041',
        'Karthik Subramanian',
        '+91 ••••••4821',
        'No 14, Murugan Kovil pakathula, Anna Salai 2nd cross, Madurai 625001',
        'Door No. 14, 2nd Cross, Anna Salai, Near Murugan Temple, Madurai, Tamil Nadu - 625001',
        'Tanglish (Tamil + EN)',
        '625001',
        'Madurai',
        'Tamil Nadu',
        1499,
        88,
        24,
        'LOW',
        'Auto-Approve COD Dispatch',
        'CLEARED',
        0,
        JSON.stringify([
          'Door number & cross street verified',
          'Vernacular landmark "pakathula" normalized to "Near"',
          'Moderate Tier-2 pincode RTO baseline (23.4%)',
        ]),
        'RTOShield-Vernacular-v2',
      ],
      [
        'RTO-2026-9042',
        'Rohit Yadav',
        '+91 ••••••7710',
        'Bada mandir ke paas, gali number nai pata, station road Patna 800001',
        'Station Road, Near Bada Mandir (Missing House/Flat No.), Patna, Bihar - 800001',
        'Hinglish (Hindi + EN)',
        '800001',
        'Patna',
        'Bihar',
        3899,
        34,
        84,
        'CRITICAL',
        'Block COD -> Require ₹199 UPI Partial Prepay',
        'PREPAID_NUDGE',
        265,
        JSON.stringify([
          'Critical: Missing house/flat number ("gali number nai pata")',
          'High-risk Tier-3 pincode (38.6% historical RTO)',
          'High COD ticket size (₹3,899) elevates impulse refusal risk',
        ]),
        'RTOShield-Vernacular-v2',
      ],
      [
        'RTO-2026-9043',
        'Priya Deshmukh',
        '+91 ••••••3319',
        'Flat 402, Sai Krupa Residency, FC Road, Shivajinagar, Pune 411001',
        'Flat 402, Sai Krupa Residency, Fergusson College Road, Shivajinagar, Pune, Maharashtra - 411001',
        'English / Marathi',
        '411001',
        'Pune',
        'Maharashtra',
        1199,
        96,
        14,
        'LOW',
        'Auto-Approve COD Dispatch',
        'CLEARED',
        0,
        JSON.stringify([
          'Structured apartment & flat number parsed',
          'Low metro RTO pincode (14.9%)',
          'Standard COD ticket size',
        ]),
        'RTOShield-Vernacular-v2',
      ],
      [
        'RTO-2026-9044',
        'Imran Siddiqui',
        '+91 ••••••9045',
        'Aminabad chauk b/h old medical store, call before delivery Lucknow 226001',
        'Behind Old Medical Store, Aminabad Chowk (Unnumbered Building), Lucknow, Uttar Pradesh - 226001',
        'Hinglish (Hindi + EN)',
        '226001',
        'Lucknow',
        'Uttar Pradesh',
        2650,
        52,
        68,
        'HIGH',
        'Trigger WhatsApp Address & Intent Confirmation',
        'HOLD_VERIFY',
        185,
        JSON.stringify([
          'Unnumbered premise ("b/h old medical store")',
          'Elevated Lucknow pincode RTO (32.5%)',
          'Delivery-call dependency increases 1st-attempt failure',
        ]),
        'RTOShield-Vernacular-v2',
      ],
      [
        'RTO-2026-9045',
        'Lakshmi Narayanan',
        '+91 ••••••1182',
        '22/B, Gandhi Puram bus stand opp, 3rd street, Coimbatore 641001',
        'No. 22/B, 3rd Street, Opposite Gandhipuram Bus Stand, Coimbatore, Tamil Nadu - 641001',
        'Tanglish (Tamil + EN)',
        '641001',
        'Coimbatore',
        'Tamil Nadu',
        899,
        91,
        19,
        'LOW',
        'Auto-Approve COD Dispatch',
        'CLEARED',
        0,
        JSON.stringify([
          'Door number 22/B & street extracted cleanly',
          'Recognizable transit landmark normalized',
        ]),
        'RTOShield-Vernacular-v2',
      ],
      [
        'RTO-2026-9046',
        'Saurabh Tiwari',
        '+91 ••••••6620',
        'near railway fatak test order jaldi bhejo Kanpur 208001',
        'Near Railway Crossing (Flagged Placeholder/Incomplete), Kanpur, Uttar Pradesh - 208001',
        'Hinglish (Hindi + EN)',
        '208001',
        'Kanpur',
        'Uttar Pradesh',
        4499,
        21,
        91,
        'CRITICAL',
        'Hold & Convert to 100% Prepaid Only',
        'BLOCKED',
        310,
        JSON.stringify([
          'Suspicious keyword detected ("test order")',
          'Severe address incompleteness (no door/street/locality)',
          'High-risk Kanpur pincode (36.2% RTO) + ₹4,499 COD',
        ]),
        'RTOShield-Vernacular-v2',
      ],
      [
        'RTO-2026-9047',
        'Ananya Chatterjee',
        '+91 ••••••5590',
        'House 8A, Near Kalighat petrol pump, Koramangala 4th Block, Bengaluru 560034',
        'House 8A, 4th Block, Koramangala, Near Petrol Pump, Bengaluru, Karnataka - 560034',
        'English / Bengali',
        '560034',
        'Bengaluru',
        'Karnataka',
        1750,
        94,
        16,
        'LOW',
        'Auto-Approve COD Dispatch',
        'CLEARED',
        0,
        JSON.stringify([
          'Complete metro grid address (House + Block + Locality)',
          'Lowest-tier RTO pincode (12.8%)',
        ]),
        'RTOShield-Vernacular-v2',
      ],
      [
        'RTO-2026-9048',
        'Vikas Meena',
        '+91 ••••••2840',
        'Johari bazaar gali, dukaan ke upar wala kamra, Jaipur 302001',
        'Upper Room Above Shop, Johari Bazaar Lane (Missing Shop/House No.), Jaipur, Rajasthan - 302001',
        'Hinglish (Hindi + EN)',
        '302001',
        'Jaipur',
        'Rajasthan',
        2199,
        49,
        61,
        'MEDIUM',
        'Send Vernacular Hindi WhatsApp Pin-Drop Link',
        'HOLD_VERIFY',
        160,
        JSON.stringify([
          'Vernacular descriptor "dukaan ke upar wala kamra" lacks shop name/number',
          'Jaipur bazaar zone has 27.8% historical COD RTO',
        ]),
        'RTOShield-Vernacular-v2',
      ],
    ];

    for (const row of sampleOrders) {
      insertOrder.run(...row);
    }
  }

  const keyCount = db.prepare('SELECT COUNT(*) as count FROM api_keys').get() as { count: number };
  if (keyCount.count === 0) {
    const demoKey = 'rto_live_demo_shopify_webhook_sandbox_key';
    db.prepare(
      `INSERT INTO api_keys (name, key_prefix, key_hash, scopes, rate_limit_rpm, usage_count)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).run(
      'Shopify Checkout Webhook (Sandbox)',
      demoKey.slice(0, 16),
      hashApiKey(demoKey),
      'score:write,orders:read',
      120,
      42
    );
  }

  const auditCount = db.prepare('SELECT COUNT(*) as count FROM audit_logs').get() as {
    count: number;
  };
  if (auditCount.count === 0) {
    db.prepare(
      `INSERT INTO audit_logs (event_type, actor, details_json, ip_address)
       VALUES (?, ?, ?, ?)`
    ).run(
      'SYSTEM_BOOT',
      'rtoshield-backend',
      JSON.stringify({ db: 'node:sqlite WAL', security: 'Helmet + RateLimit + Zod + AES-256-GCM' }),
      '127.0.0.1'
    );
  }
}

seedDatabase();

export function logAudit(
  eventType: string,
  actor: string,
  details: Record<string, unknown>,
  ipAddress = '127.0.0.1'
): void {
  db.prepare(
    `INSERT INTO audit_logs (event_type, actor, details_json, ip_address) VALUES (?, ?, ?, ?)`
  ).run(eventType, actor, JSON.stringify(details), ipAddress);
}
