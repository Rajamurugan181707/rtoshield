import React, { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GriflanHeader, type ActiveView } from './components/GriflanHeader';
import { HeroGlobeCanvas } from './components/HeroGlobeCanvas';
import { AboutDrawer } from './components/AboutDrawer';
import { ScoreConsoleOverlay } from './components/ScoreConsoleOverlay';
import { RtoCalculatorOverlay } from './components/RtoCalculatorOverlay';
import { OrderLedgerSection } from './components/OrderLedgerSection';
import { SecurityAnalyticsSection } from './components/SecurityAnalyticsSection';
import { api } from './lib/api';
import type { AnalyticsResponse, OrderItem, SecurityStatusResponse } from './types';

export const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ActiveView>('globe');
  const [orders, setOrders] = useState<OrderItem[]>([]);
  const [tierFilter, setTierFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [analytics, setAnalytics] = useState<AnalyticsResponse | null>(null);
  const [security, setSecurity] = useState<SecurityStatusResponse | null>(null);

  const fetchAllData = useCallback(async () => {
    try {
      const [ordersRes, analyticsRes, securityRes] = await Promise.all([
        api.getOrders(tierFilter, searchQuery),
        api.getAnalytics(),
        api.getSecurityStatus(),
      ]);
      setOrders(ordersRes.orders);
      setAnalytics(analyticsRes);
      setSecurity(securityRes);
    } catch {
      // Backend warming up
    }
  }, [tierFilter, searchQuery]);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  return (
    <div className="fixed inset-0 w-screen h-screen overflow-hidden bg-obsidian text-cream">
      <GriflanHeader activeView={activeView} onSelectView={setActiveView} />

      {/* Exact labs.griflan.com Full-Viewport Fixed 3D Curved Spherical Globe */}
      <HeroGlobeCanvas isActive={activeView === 'globe'} onOpenView={setActiveView} />

      {/* Exact labs.griflan.com/about Left 36.364% Drawer */}
      <AboutDrawer open={activeView === 'about'} onClose={() => setActiveView('globe')} />

      {/* Exact labs.griflan.com/contact 3-Column Hairline-Aligned Live COD Scorer Overlay */}
      <ScoreConsoleOverlay open={activeView === 'scorer'} onOrderScored={fetchAllData} />

      {/* Interactive COD RTO Loss & ROI Calculator Overlay */}
      <RtoCalculatorOverlay open={activeView === 'calculator'} onOpenView={setActiveView} />

      {/* Persistent SQL Order Ledger Overlay */}
      <AnimatePresence>
        {activeView === 'ledger' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-35 bg-obsidian pt-[116px] overflow-y-auto"
          >
            <OrderLedgerSection
              orders={orders}
              tierFilter={tierFilter}
              searchQuery={searchQuery}
              onTierChange={setTierFilter}
              onSearchChange={setSearchQuery}
              onRefresh={fetchAllData}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Vanta WebGL Analytics + Vibe-Security Audit Overlay */}
      <AnimatePresence>
        {activeView === 'security' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-35 bg-obsidian pt-[116px] overflow-y-auto"
          >
            <SecurityAnalyticsSection analytics={analytics} security={security} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
