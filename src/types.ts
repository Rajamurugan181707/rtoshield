export interface OrderItem {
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
  signals: string[];
  ai_engine: string;
  created_at: string;
}

export interface AnalyticsResponse {
  summary: {
    totalOrders: number;
    avgRiskScore: number;
    avgAddressQuality: number;
    totalSavingsInr: number;
    highRiskBlocked: number;
  };
  byTier: Array<{ tier: string; count: number }>;
  byLanguage: Array<{ language: string; count: number; avgRisk: number }>;
  topRiskyPincodes: Array<{
    pincode: string;
    city: string;
    state: string;
    zone_tier: string;
    historical_rto_rate: number;
    avg_delivery_attempts: number;
  }>;
}

export interface ApiKeyItem {
  id: number;
  name: string;
  key_prefix: string;
  scopes: string;
  rate_limit_rpm: number;
  usage_count: number;
  last_used_at: string | null;
  revoked: number;
  created_at: string;
}

export interface ProviderKeyStatus {
  configured: boolean;
  source: string;
  provider: 'gemini' | 'openai';
  maskedPreview: string | null;
  updatedAt?: string | null;
}

export interface SecurityStatusResponse {
  posture: string;
  checks: Array<{ id: string; label: string; status: string }>;
  recentAuditLogs: Array<{
    id: number;
    event_type: string;
    actor: string;
    details: Record<string, unknown>;
    created_at: string;
  }>;
}

export interface ScoreResponse {
  id: number;
  orderRef: string;
  phoneMasked: string;
  normalizedAddress: string;
  detectedLanguage: string;
  city: string;
  state: string;
  zoneTier: string;
  addressQualityScore: number;
  riskScore: number;
  riskTier: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  recommendedAction: string;
  defaultStatus: 'CLEARED' | 'HOLD_VERIFY' | 'PREPAID_NUDGE' | 'BLOCKED';
  estimatedSavingsInr: number;
  signals: string[];
  tokenDiffs?: Array<{ from: string; to: string }>;
  whatsappNudge?: {
    language: string;
    message: string;
    upiAmountInr: number;
    upiDeepLink: string;
  };
  conversionSafePlan?: {
    strategy: 'FRICTIONLESS_COD' | 'PREPAID_INCENTIVE' | 'PARTIAL_COD_TOKEN' | 'PREPAID_ONLY';
    headline: string;
    partialUpiTokenInr: number;
    prepaidDiscountInr: number;
    conversionRetentionPct: number;
    revenueProtectedInr: number;
  };
  voiceAiScript?: {
    language: string;
    langCode: string;
    script: string;
  };
  phoneVelocityCount24h?: number;
  priorHighRiskCount?: number;
  aiEngine: string;
  latencyMs: number;
}
