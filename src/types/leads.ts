export type LeadStatus = 'New' | 'Contacted' | 'Qualified' | 'Converted' | 'Rejected';

export interface Lead {
  id: string;
  fullName: string;
  businessName: string;
  businessEmail: string;
  websiteUrl: string;
  businessLocation: string;
  businessType: string;
  serviceInterested: string;
  additionalInfo: string;
  status: LeadStatus;
  notes: string;
  createdAt: string;
}

const STORAGE_KEY = 'localrank_leads';

export const DEFAULT_LEADS: Lead[] = [
  {
    id: 'lead_101',
    fullName: 'Marcus Vance',
    businessName: 'Summit Steam & Clean',
    businessEmail: 'marcus@summitsteamclean.com',
    websiteUrl: 'https://summitsteamclean.com',
    businessLocation: 'Columbus, OH',
    businessType: 'Carpet Cleaning',
    serviceInterested: 'Local SEO Starter ($400/mo)',
    additionalInfo: 'Looking to rank in Dublin and Westerville suburbs.',
    status: 'Qualified',
    notes: 'Checked GBP: missing secondary upholstery category. Good candidate for Starter.',
    createdAt: '2026-12-01',
  },
  {
    id: 'lead_102',
    fullName: 'Elena Brooks',
    businessName: 'PureFiber Carpet Care',
    businessEmail: 'elena@purefibercare.com',
    websiteUrl: 'https://purefibercare.com',
    businessLocation: 'Phoenix, AZ',
    businessType: 'Carpet Cleaning',
    serviceInterested: 'SEO Audit ($100 one-time)',
    additionalInfo: 'Submitted via /seo-audit Meta ad campaign.',
    status: 'New',
    notes: '',
    createdAt: '2026-12-02',
  },
  {
    id: 'lead_103',
    fullName: 'David Chen',
    businessName: 'Apex Flow Plumbing',
    businessEmail: 'david@apexflowplumbing.com',
    websiteUrl: 'https://apexflowplumbing.com',
    businessLocation: 'Charlotte, NC',
    businessType: 'Plumbing',
    serviceInterested: 'Local SEO Growth ($600/mo)',
    additionalInfo: 'Expanding to 2 new service trucks next quarter.',
    status: 'Contacted',
    notes: 'Sent initial Loom review on Dec 1.',
    createdAt: '2026-11-29',
  },
  {
    id: 'lead_104',
    fullName: 'Sarah Jenkins',
    businessName: 'BrightRoom Rug & Carpet',
    businessEmail: 'sarah@brightroomrug.com',
    websiteUrl: 'https://brightroomrug.com',
    businessLocation: 'Denver, CO',
    businessType: 'Carpet Cleaning',
    serviceInterested: 'Free SEO Review',
    additionalInfo: 'Website redesigned 6 months ago, traffic dropped.',
    status: 'Converted',
    notes: 'Signed Starter plan after $100 audit revealed missing redirects.',
    createdAt: '2026-11-25',
  },
];

export function loadLeads(): Lead[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Fallback to defaults if localStorage is unavailable or invalid
  }
  return DEFAULT_LEADS;
}

export function saveLeads(leads: Lead[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
  } catch {
    // Ignore storage quota errors
  }
}

export function createLeadRecord(input: {
  fullName: string;
  businessName: string;
  businessEmail: string;
  websiteUrl: string;
  businessLocation: string;
  businessType: string;
  serviceInterested: string;
  additionalInfo?: string;
  notes?: string;
}): Lead {
  return {
    id: `lead_${Date.now()}`,
    fullName: input.fullName.trim(),
    businessName: input.businessName.trim(),
    businessEmail: input.businessEmail.trim(),
    websiteUrl: input.websiteUrl.trim(),
    businessLocation: input.businessLocation.trim(),
    businessType: input.businessType,
    serviceInterested: input.serviceInterested,
    additionalInfo: (input.additionalInfo || '').trim(),
    status: 'New',
    notes: input.notes || '',
    createdAt: new Date().toISOString().split('T')[0],
  };
}
