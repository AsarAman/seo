import { useState, FormEvent } from 'react';
import {
  Globe,
  Clock,
  ArrowRight,
  Terminal,
  FileEdit,
  Search,
  TrendingUp,
  Network,
  ListChecks,
  ChevronDown,
} from 'lucide-react';
import { Lead, createLeadRecord } from '../types/leads';
import { AppRoute } from './Homepage';

interface SeoAuditPageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
  onAddLead: (lead: Lead) => void;
}

type AuditTabKey = 'technical' | 'onpage' | 'competitors';

interface SampleRow {
  check: string;
  priority: 'High' | 'Medium' | 'Low';
  finding: string;
}

const SAMPLE_TABLES: Record<AuditTabKey, SampleRow[]> = {
  technical: [
    {
      check: 'Mobile Page Speed (LCP)',
      priority: 'High',
      finding:
        'Uncompressed hero images delay mobile load to 4.8s. Convert to WebP and lazy-load below-the-fold assets.',
    },
    {
      check: 'Duplicate Title Tags',
      priority: 'High',
      finding:
        '6 service pages share the same homepage title tag. Assign unique Service + City titles.',
    },
    {
      check: 'LocalBusiness Schema',
      priority: 'Medium',
      finding:
        'Missing structured service area and NAP schema. Add JSON-LD matching Google Business Profile.',
    },
  ],
  onpage: [
    {
      check: 'Service + City H1 Structure',
      priority: 'High',
      finding:
        'Main carpet cleaning page H1 reads "Welcome". Update to "Carpet Cleaning in [City, State]".',
    },
    {
      check: 'Internal Link Depth',
      priority: 'Medium',
      finding:
        'Pet odor & upholstery pages are 4 clicks deep. Link directly from homepage service grid.',
    },
    {
      check: 'Location Page Coverage',
      priority: 'Medium',
      finding:
        'Missing dedicated pages for 3 neighboring suburbs with active search demand.',
    },
  ],
  competitors: [
    {
      check: 'GBP Primary Category Match',
      priority: 'High',
      finding:
        'Top 3 competitors use "Carpet cleaning service" + secondary upholstery categories; yours uses generic "Cleaning service".',
    },
    {
      check: 'Local Directory Citations',
      priority: 'Medium',
      finding:
        'Address mismatch found across 7 local directories. Standardize NAP format.',
    },
    {
      check: 'Referring Local Domains',
      priority: 'Low',
      finding:
        'Competitors average 18 local chamber/trade links vs. 4 on your domain.',
    },
  ],
};

const AUDIT_FAQS = [
  {
    q: 'How quickly will I receive my $100 SEO Audit?',
    a: 'Standard turnaround is 3–5 business days from submission. We review your site manually so nothing is missed.',
  },
  {
    q: 'Do I have to sign up for a monthly plan afterward?',
    a: 'No. You own the audit and prioritized action plan outright with zero obligation to purchase a monthly retainer.',
  },
];

const PRIORITY_STYLE: Record<SampleRow['priority'], string> = {
  High: 'bg-light-error-container text-light-on-error-container',
  Medium: 'bg-light-secondary-container text-light-on-secondary-container',
  Low: 'bg-light-surface-container text-light-on-surface-variant',
};

export function SeoAuditPage({ onNavigate, onAddLead }: SeoAuditPageProps) {
  const [activeTab, setActiveTab] = useState<AuditTabKey>('technical');
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

  // Order form state
  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [businessLocation, setBusinessLocation] = useState('');
  const [businessType, setBusinessType] = useState('Carpet Cleaning');
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; message: string } | null>(
    null
  );

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    if (
      !fullName.trim() ||
      !businessName.trim() ||
      !businessEmail.includes('@') ||
      !websiteUrl.trim() ||
      !businessLocation.trim() ||
      !consent
    ) {
      setFeedback({
        type: 'error',
        message: 'Please complete all required fields and accept the privacy consent.',
      });
      return;
    }

    const newLead = createLeadRecord({
      fullName,
      businessName,
      businessEmail,
      websiteUrl,
      businessLocation,
      businessType,
      serviceInterested: 'SEO Audit ($100 one-time)',
      additionalInfo,
      notes: 'Submitted via /seo-audit landing page',
    });

    onAddLead(newLead);
    setFeedback({
      type: 'success',
      message: `Audit request received for ${businessName.trim()}. We will email your $100 audit confirmation shortly.`,
    });

    setFullName('');
    setBusinessName('');
    setBusinessEmail('');
    setWebsiteUrl('');
    setBusinessLocation('');
    setBusinessType('Carpet Cleaning');
    setAdditionalInfo('');
    setConsent(false);
  };

  const rows = SAMPLE_TABLES[activeTab];

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      {/* Focused Ad-Landing Header */}
      <header className="sticky top-0 z-40 bg-light-surface-container-lowest/95 backdrop-blur-sm border-b border-light-outline-variant">
        <div className="max-w-5xl mx-auto px-page-margin h-16 flex items-center justify-between gap-gutter-md">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="flex items-center gap-gutter-sm shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded whitespace-nowrap"
          >
            <div className="w-8 h-8 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <Globe className="w-4 h-4" aria-hidden="true" />
            </div>
            <span className="font-headline text-title-md sm:text-title-lg text-light-on-surface whitespace-nowrap">
              LocalRank Pro
            </span>
          </button>

          <div className="flex items-center gap-gutter-md shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="hidden sm:inline-flex font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface transition-colors cursor-pointer whitespace-nowrap"
            >
              Back to Homepage
            </button>
            <a
              href="#audit-order-form"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('audit-order-form');
              }}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2 rounded bg-light-secondary text-light-on-secondary font-label text-label-md sm:text-label-lg hover:opacity-95 transition-opacity duration-120 whitespace-nowrap"
            >
              <span>Request $100 Audit</span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Ad Landing Hero */}
        <section className="bg-light-surface border-b border-light-outline-variant py-12 lg:py-24">
          <div className="max-w-4xl mx-auto px-page-margin flex flex-col items-center text-center gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm px-3 py-1.5 rounded-full bg-light-secondary-container text-light-on-secondary-container">
              <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="font-label text-label-md tabular-nums">
                Turnaround: 3–5 Business Days · $100 One-Time
              </span>
            </div>

            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance max-w-3xl">
              Find Out What&apos;s Holding Your Website Back on Google
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-2xl">
              Get a manual, plain-English SEO audit built for local service businesses. See the
              exact technical, on-page, keyword, and competitor gaps costing you local calls—for a
              flat $100 one-time fee with no monthly retainer required.
            </p>

            <div className="flex flex-col sm:flex-row w-full sm:w-auto items-center justify-center gap-gutter-md pt-gutter-xs">
              <a
                href="#audit-order-form"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('audit-order-form');
                }}
                className="inline-flex items-center justify-center gap-gutter-sm w-full sm:w-auto px-gutter-lg py-3.5 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-95 transition-opacity duration-120 whitespace-nowrap"
              >
                <span>Request Your $100 SEO Audit</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#sample-report"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('sample-report');
                }}
                className="inline-flex items-center justify-center gap-gutter-sm w-full sm:w-auto px-gutter-lg py-3.5 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-120 whitespace-nowrap"
              >
                <span>View Sample Report</span>
              </a>
            </div>
          </div>
        </section>

        {/* What's Included (6 Modules) */}
        <section className="bg-light-surface-container-low py-section border-b border-light-outline-variant">
          <div className="max-w-5xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <div className="max-w-2xl flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface">
                Everything Included in Your Audit
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                Every audit is manually reviewed for your specific US service area—never an
                automated PDF export.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              <div className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                <Terminal className="w-5 h-5 text-light-secondary" aria-hidden="true" />
                <h3 className="font-title text-title-md text-light-on-surface">Technical SEO</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Crawl errors, indexing status, mobile speed, canonical tags, and Core Web Vitals
                  checks.
                </p>
              </div>
              <div className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                <FileEdit className="w-5 h-5 text-light-secondary" aria-hidden="true" />
                <h3 className="font-title text-title-md text-light-on-surface">On-page SEO</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Title tags, meta descriptions, heading structure, and service page content
                  clarity.
                </p>
              </div>
              <div className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                <Search className="w-5 h-5 text-light-secondary" aria-hidden="true" />
                <h3 className="font-title text-title-md text-light-on-surface">
                  Keyword opportunities
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  High-intent local service keywords and missing city-level pages in your market.
                </p>
              </div>
              <div className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                <TrendingUp className="w-5 h-5 text-light-secondary" aria-hidden="true" />
                <h3 className="font-title text-title-md text-light-on-surface">
                  Competitor analysis
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Side-by-side comparison against the top 3 ranking local competitors in your city.
                </p>
              </div>
              <div className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                <Network className="w-5 h-5 text-light-secondary" aria-hidden="true" />
                <h3 className="font-title text-title-md text-light-on-surface">
                  Backlink analysis
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Domain authority, local directory citations, and link gaps compared to local
                  leaders.
                </p>
              </div>
              <div className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                <ListChecks className="w-5 h-5 text-light-secondary" aria-hidden="true" />
                <h3 className="font-title text-title-md text-light-on-surface">
                  Prioritized action plan
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Ranked checklist of quick wins and foundational fixes ordered by expected impact.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Sample Audit Report Section */}
        <section
          id="sample-report"
          className="bg-light-surface py-section border-b border-light-outline-variant"
        >
          <div className="max-w-5xl mx-auto px-page-margin flex flex-col gap-gutter-lg">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
              <div>
                <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface">
                  Sample Audit Report Preview
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  Example diagnostic findings for a local carpet cleaning website.
                </p>
              </div>
              <div className="flex items-center gap-gutter-xs">
                {(
                  [
                    { key: 'technical', label: 'Technical' },
                    { key: 'onpage', label: 'On-Page' },
                    { key: 'competitors', label: 'Competitors' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key)}
                    className={`px-3 py-1.5 rounded font-label text-label-md transition-colors duration-120 cursor-pointer whitespace-nowrap ${
                      activeTab === tab.key
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                    <tr>
                      <th
                        scope="col"
                        className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant"
                      >
                        Audit Check
                      </th>
                      <th
                        scope="col"
                        className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant"
                      >
                        Priority
                      </th>
                      <th
                        scope="col"
                        className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant"
                      >
                        Sample Finding &amp; Recommended Fix
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant">
                    {rows.map((row) => (
                      <tr key={row.check}>
                        <td className="px-gutter-md py-3 font-body text-body-md text-light-on-surface">
                          {row.check}
                        </td>
                        <td className="px-gutter-md py-3">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm ${
                              PRIORITY_STYLE[row.priority]
                            }`}
                          >
                            {row.priority}
                          </span>
                        </td>
                        <td className="px-gutter-md py-3 font-body text-body-sm text-light-on-surface-variant">
                          {row.finding}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Audit FAQs */}
        <section className="bg-light-surface-container-low py-section border-b border-light-outline-variant">
          <div className="max-w-4xl mx-auto px-page-margin flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-lg text-light-on-surface">
              Audit Questions &amp; Answers
            </h2>
            <div className="flex flex-col gap-gutter-sm">
              {AUDIT_FAQS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.q}
                    className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md px-gutter-lg py-gutter-md"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      className="w-full flex items-center justify-between gap-gutter-md text-left cursor-pointer"
                    >
                      <span className="font-title text-title-md text-light-on-surface">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-light-on-surface-variant transition-transform duration-200 shrink-0 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="pt-gutter-md mt-gutter-md border-t border-light-outline-variant">
                        <p className="font-body text-body-md text-light-on-surface-variant">
                          {item.a}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Audit Order / Contact Form */}
        <section id="audit-order-form" className="bg-light-surface py-section">
          <div className="max-w-3xl mx-auto px-page-margin">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg lg:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-lg text-light-on-surface">
                  Request Your $100 SEO Audit
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Enter your website and business details below. We will confirm your audit slot and
                  send next steps by email.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
                <div className="hidden" aria-hidden="true">
                  <label>
                    Leave empty{' '}
                    <input
                      type="text"
                      name="company_fax"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      Full name *
                    </span>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant/60 focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      Business name *
                    </span>
                    <input
                      type="text"
                      name="businessName"
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="CleanPro Carpet Care"
                      className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant/60 focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      Business email *
                    </span>
                    <input
                      type="email"
                      name="businessEmail"
                      required
                      value={businessEmail}
                      onChange={(e) => setBusinessEmail(e.target.value)}
                      placeholder="alex@cleanprocarpet.com"
                      className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant/60 focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      Website URL *
                    </span>
                    <input
                      type="url"
                      name="websiteUrl"
                      required
                      value={websiteUrl}
                      onChange={(e) => setWebsiteUrl(e.target.value)}
                      placeholder="https://cleanprocarpet.com"
                      className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant/60 focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      Business location (City, State) *
                    </span>
                    <input
                      type="text"
                      name="businessLocation"
                      required
                      value={businessLocation}
                      onChange={(e) => setBusinessLocation(e.target.value)}
                      placeholder="Austin, TX"
                      className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant/60 focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      Business type *
                    </span>
                    <select
                      name="businessType"
                      required
                      value={businessType}
                      onChange={(e) => setBusinessType(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
                    >
                      <option value="Carpet Cleaning">Carpet Cleaning</option>
                      <option value="Plumbing">Plumbing</option>
                      <option value="HVAC">HVAC</option>
                      <option value="Roofing">Roofing</option>
                      <option value="Other Local Home Service">Other Local Home Service</option>
                    </select>
                  </label>
                </div>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Additional information
                  </span>
                  <textarea
                    name="additionalInfo"
                    rows={2}
                    value={additionalInfo}
                    onChange={(e) => setAdditionalInfo(e.target.value)}
                    placeholder="Any specific pages, cities, or ranking drops you want us to inspect..."
                    className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant/60 focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
                  />
                </label>

                <label className="flex items-start gap-gutter-sm cursor-pointer">
                  <input
                    type="checkbox"
                    name="consent"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 rounded border-light-outline-variant text-light-secondary focus:ring-light-secondary shrink-0"
                  />
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    I agree to receive my $100 SEO Audit details and follow-up via email.
                  </span>
                </label>

                {feedback && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`rounded p-gutter-md font-body text-body-sm border ${
                      feedback.type === 'error'
                        ? 'bg-light-error-container text-light-on-error-container border-light-error'
                        : 'bg-light-secondary-container text-light-on-secondary-container border-light-secondary'
                    }`}
                  >
                    {feedback.message}
                  </div>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-95 transition-opacity duration-120 cursor-pointer"
                >
                  <span>Request $100 SEO Audit</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-light-primary text-light-on-primary py-gutter-lg border-t border-light-outline-variant">
        <div className="max-w-5xl mx-auto px-page-margin flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <span className="font-body text-body-sm text-light-on-primary-container">
            LocalRank Pro · US Local SEO Services
          </span>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="font-label text-label-md text-light-on-primary-container hover:text-light-on-primary cursor-pointer"
          >
            Return to Homepage
          </button>
        </div>
      </footer>
    </div>
  );
}
