import { useState, useEffect, useCallback } from 'react';
import { Lead, LeadStatus, loadLeads, saveLeads } from './types/leads';
import { Homepage, AppRoute } from './pages/Homepage';
import { SeoAuditPage } from './pages/SeoAuditPage';
import { AdminLeadsPage } from './pages/AdminLeadsPage';

function resolveRouteFromPath(pathname: string): AppRoute {
  const normalized = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (normalized === '/seo-audit') return '/seo-audit';
  if (normalized === '/admin') return '/admin';
  return '/';
}

const ROUTE_TITLES: Record<AppRoute, string> = {
  '/': 'LocalRank Pro — Local SEO Services for Carpet Cleaning & Home Service Businesses',
  '/seo-audit': 'Professional SEO Audit ($100) — LocalRank Pro',
  '/admin': 'Admin Leads Dashboard — LocalRank Pro',
};

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    resolveRouteFromPath(window.location.pathname)
  );
  const [leads, setLeads] = useState<Lead[]>(() => loadLeads());

  useEffect(() => {
    document.title = ROUTE_TITLES[route];
  }, [route]);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(resolveRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((nextRoute: AppRoute, hash?: string) => {
    const targetUrl = hash ? `${nextRoute}#${hash}` : nextRoute;
    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
    setRoute(nextRoute);
    if (hash) {
      requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const handleAddLead = useCallback((newLead: Lead) => {
    setLeads((prev) => {
      const next = [newLead, ...prev];
      saveLeads(next);
      return next;
    });
  }, []);

  const handleUpdateLead = useCallback((id: string, status: LeadStatus, notes: string) => {
    setLeads((prev) => {
      const next = prev.map((lead) =>
        lead.id === id ? { ...lead, status, notes } : lead
      );
      saveLeads(next);
      return next;
    });
  }, []);

  if (route === '/seo-audit') {
    return <SeoAuditPage onNavigate={navigate} onAddLead={handleAddLead} />;
  }

  if (route === '/admin') {
    return (
      <AdminLeadsPage
        leads={leads}
        onNavigate={navigate}
        onUpdateLead={handleUpdateLead}
      />
    );
  }

  return <Homepage onNavigate={navigate} onAddLead={handleAddLead} />;
}
