import { useState, FormEvent } from 'react';
import {
  Globe,
  BadgeCheck,
  ArrowRight,
  CheckCircle2,
  Wrench,
  Activity,
  BarChart3,
  UserCheck,
  AlertCircle,
  MapPinOff,
  Gauge,
  Unlink,
  Store,
  TrendingUp,
  ClipboardCheck,
  FileEdit,
  MapPin,
  Terminal,
  Network,
  Check,
  ChevronDown,
  Send,
  Menu,
  X,
} from 'lucide-react';
import { Lead, createLeadRecord } from '../types/leads';

export type AppRoute = '/' | '/seo-audit' | '/admin';

interface HomepageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
  onAddLead: (lead: Lead) => void;
}

const FAQS = [
  {
    q: 'How long does SEO take?',
    a: 'Most local service businesses begin seeing indexing improvements and early ranking movement within 60 to 90 days, with stronger organic traffic and call volume compounding over 4 to 6 months depending on local competition.',
  },
  {
    q: 'What is included in an SEO audit?',
    a: 'Our $100 SEO Audit covers technical crawl health, on-page service keyword alignment, local competitor comparison, backlink profile review, and a prioritized action plan you can implement yourself or hand to us.',
  },
  {
    q: 'Do you guarantee Google rankings?',
    a: 'No ethical SEO provider can guarantee a specific #1 ranking because Google controls its algorithm. What we guarantee is transparent, methodical execution of proven technical, on-page, and local signals.',
  },
  {
    q: 'Do you work with small businesses?',
    a: 'Yes. We specifically serve small and independent US local service businesses—starting with carpet cleaning companies and expanding across plumbing, HVAC, roofing, and related home services.',
  },
  {
    q: 'How does monthly SEO work?',
    a: 'Each month we execute a clear set of deliverables—optimizing your Google Business Profile, improving target service pages, strengthening internal links, checking citations, and sending a transparent progress report.',
  },
  {
    q: 'Can I purchase an audit without a monthly package?',
    a: 'Yes. The $100 SEO Audit is a standalone one-time service with zero obligation to sign up for a monthly retainer.',
  },
  {
    q: 'How do I get started?',
    a: 'Submit your website and business details in the form below to request a Free SEO Review, or go directly to our $100 SEO Audit page if you want a full diagnostic report.',
  },
];

export function Homepage({ onNavigate, onAddLead }: HomepageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

  // Lead form state
  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [businessLocation, setBusinessLocation] = useState('');
  const [businessType, setBusinessType] = useState('Carpet Cleaning');
  const [serviceInterested, setServiceInterested] = useState('Free SEO Review');
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; message: string } | null>(
    null
  );

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceAndScroll = (service: string) => {
    setServiceInterested(service);
    setFeedback(null);
    scrollToSection('lead-form');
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
        message:
          'Please complete all required fields with a valid business email, website URL, and privacy consent.',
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
      serviceInterested,
      additionalInfo,
    });

    onAddLead(newLead);
    setFeedback({
      type: 'success',
      message: `Thank you, ${fullName.trim()}. Your SEO review request for ${businessName.trim()} has been received.`,
    });

    setFullName('');
    setBusinessName('');
    setBusinessEmail('');
    setWebsiteUrl('');
    setBusinessLocation('');
    setBusinessType('Carpet Cleaning');
    setServiceInterested('Free SEO Review');
    setAdditionalInfo('');
    setConsent(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-light-surface-container-lowest/95 backdrop-blur-sm border-b border-light-outline-variant">
        <div className="max-w-6xl mx-auto px-page-margin h-16 flex items-center justify-between gap-gutter-md">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded whitespace-nowrap"
          >
            <div className="w-8 h-8 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <Globe className="w-4 h-4" aria-hidden="true" />
            </div>
            <span className="font-headline text-title-md sm:text-title-lg text-light-on-surface whitespace-nowrap">
              LocalRank Pro
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-lg">
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('services');
              }}
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-120 whitespace-nowrap shrink-0"
            >
              Services
            </a>
            <a
              href="#how-it-works"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('how-it-works');
              }}
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-120 whitespace-nowrap shrink-0"
            >
              How It Works
            </a>
            <a
              href="#pricing"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('pricing');
              }}
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-120 whitespace-nowrap shrink-0"
            >
              Pricing
            </a>
            <button
              type="button"
              onClick={() => onNavigate('/seo-audit')}
              className="font-label text-label-lg text-light-secondary hover:opacity-80 transition-opacity duration-120 whitespace-nowrap shrink-0 cursor-pointer"
            >
              $100 SEO Audit
            </button>
            <a
              href="#faq"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('faq');
              }}
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-120 whitespace-nowrap shrink-0"
            >
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/admin')}
              className="hidden sm:inline-flex items-center px-3 py-2 rounded font-label text-label-md text-light-on-surface-variant hover:bg-light-surface-container-low transition-colors duration-120 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Admin
            </button>
            <a
              href="#lead-form"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('lead-form');
              }}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2 rounded bg-light-secondary text-light-on-secondary font-label text-label-md sm:text-label-lg hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-offset-2 transition-opacity duration-120 whitespace-nowrap shrink-0"
            >
              <span>Free SEO Review</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm flex flex-col gap-gutter-xs"
          >
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('services');
              }}
              className="py-2 font-label text-label-lg text-light-on-surface"
            >
              Services
            </a>
            <a
              href="#how-it-works"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('how-it-works');
              }}
              className="py-2 font-label text-label-lg text-light-on-surface"
            >
              How It Works
            </a>
            <a
              href="#pricing"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('pricing');
              }}
              className="py-2 font-label text-label-lg text-light-on-surface"
            >
              Pricing
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('/seo-audit');
              }}
              className="py-2 text-left font-label text-label-lg text-light-secondary cursor-pointer"
            >
              $100 SEO Audit
            </button>
            <a
              href="#faq"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('faq');
              }}
              className="py-2 font-label text-label-lg text-light-on-surface"
            >
              FAQ
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('/admin');
              }}
              className="py-2 text-left font-label text-label-lg text-light-on-surface-variant border-t border-light-outline-variant mt-1 pt-2.5 cursor-pointer"
            >
              Admin Leads Portal
            </button>
          </nav>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="bg-light-surface border-b border-light-outline-variant py-12 lg:py-24">
          <div className="max-w-4xl mx-auto px-page-margin flex flex-col items-center text-center gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm px-3 py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant">
              <BadgeCheck className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
              <span className="font-label text-label-md text-light-on-surface-variant">
                Built for US Carpet Cleaning &amp; Home Services
              </span>
            </div>

            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance max-w-3xl">
              Get More Local Customers From Google
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-2xl">
              We help local service businesses improve their search visibility through strategic SEO,
              website optimization, and Google Business Profile management.
            </p>

            <div className="flex flex-col sm:flex-row w-full sm:w-auto items-center justify-center gap-gutter-md pt-gutter-xs">
              <a
                href="#lead-form"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectServiceAndScroll('Free SEO Review');
                }}
                className="inline-flex items-center justify-center gap-gutter-sm w-full sm:w-auto px-gutter-lg py-3.5 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-offset-2 transition-opacity duration-120 whitespace-nowrap"
              >
                <span>Get Your Free SEO Review</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('services');
                }}
                className="inline-flex items-center justify-center gap-gutter-sm w-full sm:w-auto px-gutter-lg py-3.5 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-120 whitespace-nowrap"
              >
                <span>Explore Our Services</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-gutter-lg pt-gutter-sm text-light-on-surface-variant">
              <div className="flex items-center gap-gutter-xs">
                <CheckCircle2 className="w-4 h-4 text-light-secondary" aria-hidden="true" />
                <span className="font-body text-body-sm">No long-term lock-in contracts</span>
              </div>
              <div className="flex items-center gap-gutter-xs">
                <CheckCircle2 className="w-4 h-4 text-light-secondary" aria-hidden="true" />
                <span className="font-body text-body-sm">Direct, independent specialist</span>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Section (4 Service Benefits) */}
        <section className="bg-light-surface-container-low border-b border-light-outline-variant py-gutter-xl">
          <div className="max-w-6xl mx-auto px-page-margin">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="w-10 h-10 rounded bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                  <Wrench className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="font-title text-title-md text-light-on-surface">
                  Practical SEO strategies
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Focused on service pages, local search intent, and Google Business Profile
                  fundamentals that bring calls.
                </p>
              </article>

              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="w-10 h-10 rounded bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                  <Activity className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="font-title text-title-md text-light-on-surface">
                  Transparent reporting
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Plain-English monthly updates showing exactly what changed on your site and how
                  local rankings respond.
                </p>
              </article>

              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="w-10 h-10 rounded bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                  <BarChart3 className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="font-title text-title-md text-light-on-surface">
                  Data-driven decisions
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Every keyword target and page edit is backed by real local search volume and
                  competitor gap analysis.
                </p>
              </article>

              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="w-10 h-10 rounded bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                  <UserCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="font-title text-title-md text-light-on-surface">
                  Personalized service
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Work directly with an independent SEO specialist who knows your market—never
                  passed to a junior account rep.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Problem Section */}
        <section className="bg-light-surface py-section border-b border-light-outline-variant">
          <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <div className="max-w-2xl flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
                Your Website Could Be Losing Valuable Local Traffic
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Most carpet cleaning and home-service websites fail to rank not because of poor
                service quality, but because of fixable structural gaps.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              <div className="h-full bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex items-start gap-gutter-md">
                <AlertCircle className="w-5 h-5 text-light-error shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md text-light-on-surface">
                    Poorly optimized service pages
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Generic pages that lump carpet, rug, and tile cleaning together without clear
                    service-specific headings.
                  </p>
                </div>
              </div>

              <div className="h-full bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex items-start gap-gutter-md">
                <MapPinOff className="w-5 h-5 text-light-error shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md text-light-on-surface">
                    Missing local keywords
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Copy that omits the cities, suburbs, and service areas homeowners actually type
                    into Google.
                  </p>
                </div>
              </div>

              <div className="h-full bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex items-start gap-gutter-md">
                <Gauge className="w-5 h-5 text-light-error shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md text-light-on-surface">
                    Technical SEO issues
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Slow mobile load times, broken links, duplicate titles, or indexing blocks that
                    hold back rankings.
                  </p>
                </div>
              </div>

              <div className="h-full bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex items-start gap-gutter-md">
                <Unlink className="w-5 h-5 text-light-error shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md text-light-on-surface">
                    Weak internal linking
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Important service and location pages buried without clear navigation paths for
                    Google or visitors.
                  </p>
                </div>
              </div>

              <div className="h-full bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex items-start gap-gutter-md">
                <Store className="w-5 h-5 text-light-error shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md text-light-on-surface">
                    Incomplete Google Business Profiles
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Wrong primary categories, missing service lists, or inconsistent business
                    details hurting Map Pack visibility.
                  </p>
                </div>
              </div>

              <div className="h-full bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex items-start gap-gutter-md">
                <TrendingUp className="w-5 h-5 text-light-error shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md text-light-on-surface">
                    Poor competitor positioning
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Local competitors outranking you simply because their pages and local citations
                    are structured better.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section
          id="services"
          className="bg-light-surface-container-low py-section border-b border-light-outline-variant"
        >
          <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
              <div className="max-w-2xl flex flex-col gap-gutter-sm">
                <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface">
                  Focused Local SEO Services
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                  Tailored for carpet cleaning companies and built to scale across plumbing, HVAC,
                  roofing, and other local home services.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/seo-audit')}
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-secondary hover:underline shrink-0 cursor-pointer"
              >
                <span>Start with a $100 SEO Audit</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {/* Service 1: SEO Audits */}
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex items-center gap-gutter-sm">
                    <div className="w-10 h-10 rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-primary shrink-0">
                      <ClipboardCheck className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface">
                      SEO Audits
                    </h3>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    A complete diagnostic of your website, competitors, and local search presence
                    with a prioritized fix roadmap.
                  </p>
                  <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-surface">
                    <li className="flex items-center gap-gutter-xs">
                      <Check className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                      <span>Technical &amp; crawlability review</span>
                    </li>
                    <li className="flex items-center gap-gutter-xs">
                      <Check className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                      <span>Competitor &amp; backlink gap check</span>
                    </li>
                    <li className="flex items-center gap-gutter-xs">
                      <Check className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                      <span>Actionable step-by-step plan</span>
                    </li>
                  </ul>
                </div>
                <footer className="pt-gutter-md border-t border-light-outline-variant">
                  <button
                    type="button"
                    onClick={() => onNavigate('/seo-audit')}
                    className="inline-flex items-center justify-center w-full px-gutter-md py-2.5 rounded bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container transition-colors duration-120 cursor-pointer"
                  >
                    View $100 Audit Details
                  </button>
                </footer>
              </article>

              {/* Service 2: On-Page SEO */}
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex items-center gap-gutter-sm">
                    <div className="w-10 h-10 rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-primary shrink-0">
                      <FileEdit className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface">
                      On-Page SEO
                    </h3>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Restructure your service pages so Google clearly understands what you do and
                    which neighborhoods you serve.
                  </p>
                  <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-surface">
                    <li className="flex items-center gap-gutter-xs">
                      <Check className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                      <span>Title tags, meta descriptions &amp; H1s</span>
                    </li>
                    <li className="flex items-center gap-gutter-xs">
                      <Check className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                      <span>Service-intent copy optimization</span>
                    </li>
                    <li className="flex items-center gap-gutter-xs">
                      <Check className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                      <span>Internal linking architecture</span>
                    </li>
                  </ul>
                </div>
                <footer className="pt-gutter-md border-t border-light-outline-variant">
                  <button
                    type="button"
                    onClick={() => handleSelectServiceAndScroll('Free SEO Review')}
                    className="inline-flex items-center justify-center w-full px-gutter-md py-2.5 rounded bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container transition-colors duration-120 cursor-pointer"
                  >
                    Request On-Page Review
                  </button>
                </footer>
              </article>

              {/* Service 3: Local SEO */}
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex items-center gap-gutter-sm">
                    <div className="w-10 h-10 rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-primary shrink-0">
                      <MapPin className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface">
                      Local SEO
                    </h3>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Capture high-intent &quot;near me&quot; and city-specific searches from
                    homeowners ready to book a cleaning or repair.
                  </p>
                  <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-surface">
                    <li className="flex items-center gap-gutter-xs">
                      <Check className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                      <span>Local keyword &amp; city research</span>
                    </li>
                    <li className="flex items-center gap-gutter-xs">
                      <Check className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                      <span>NAP citation consistency checks</span>
                    </li>
                    <li className="flex items-center gap-gutter-xs">
                      <Check className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                      <span>LocalBusiness schema markup</span>
                    </li>
                  </ul>
                </div>
                <footer className="pt-gutter-md border-t border-light-outline-variant">
                  <button
                    type="button"
                    onClick={() => scrollToSection('pricing')}
                    className="inline-flex items-center justify-center w-full px-gutter-md py-2.5 rounded bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container transition-colors duration-120 cursor-pointer"
                  >
                    Compare Local Packages
                  </button>
                </footer>
              </article>

              {/* Service 4: Google Business Profile */}
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex items-center gap-gutter-sm">
                    <div className="w-10 h-10 rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-primary shrink-0">
                      <Store className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface">
                      Google Business Profile
                    </h3>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Strengthen your Google Maps presence so local customers find your business, read
                    your services, and call directly.
                  </p>
                  <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-surface">
                    <li className="flex items-center gap-gutter-xs">
                      <Check className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                      <span>Primary &amp; secondary category tuning</span>
                    </li>
                    <li className="flex items-center gap-gutter-xs">
                      <Check className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                      <span>Service catalog &amp; area alignment</span>
                    </li>
                    <li className="flex items-center gap-gutter-xs">
                      <Check className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                      <span>Profile completeness &amp; Q&amp;A setup</span>
                    </li>
                  </ul>
                </div>
                <footer className="pt-gutter-md border-t border-light-outline-variant">
                  <button
                    type="button"
                    onClick={() => handleSelectServiceAndScroll('Local SEO Starter ($400/mo)')}
                    className="inline-flex items-center justify-center w-full px-gutter-md py-2.5 rounded bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container transition-colors duration-120 cursor-pointer"
                  >
                    Optimize My Profile
                  </button>
                </footer>
              </article>

              {/* Service 5: Technical SEO */}
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex items-center gap-gutter-sm">
                    <div className="w-10 h-10 rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-primary shrink-0">
                      <Terminal className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface">
                      Technical SEO
                    </h3>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Eliminate hidden crawl errors, slow scripts, and mobile usability bottlenecks
                    that keep Google from indexing your site.
                  </p>
                  <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-surface">
                    <li className="flex items-center gap-gutter-xs">
                      <Check className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                      <span>Core Web Vitals &amp; speed fixes</span>
                    </li>
                    <li className="flex items-center gap-gutter-xs">
                      <Check className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                      <span>XML sitemap &amp; canonical hygiene</span>
                    </li>
                    <li className="flex items-center gap-gutter-xs">
                      <Check className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                      <span>404 &amp; redirect chain cleanup</span>
                    </li>
                  </ul>
                </div>
                <footer className="pt-gutter-md border-t border-light-outline-variant">
                  <button
                    type="button"
                    onClick={() => handleSelectServiceAndScroll('SEO Audit ($100 one-time)')}
                    className="inline-flex items-center justify-center w-full px-gutter-md py-2.5 rounded bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container transition-colors duration-120 cursor-pointer"
                  >
                    Check My Site Health
                  </button>
                </footer>
              </article>

              {/* Service 6: Off-Page SEO */}
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex items-center gap-gutter-sm">
                    <div className="w-10 h-10 rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-primary shrink-0">
                      <Network className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface">
                      Off-Page SEO
                    </h3>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Build trustworthy local authority through clean business directories, industry
                    citations, and relevant local links.
                  </p>
                  <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-surface">
                    <li className="flex items-center gap-gutter-xs">
                      <Check className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                      <span>Backlink profile &amp; toxic link review</span>
                    </li>
                    <li className="flex items-center gap-gutter-xs">
                      <Check className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                      <span>Competitor link gap outreach</span>
                    </li>
                    <li className="flex items-center gap-gutter-xs">
                      <Check className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                      <span>Local directory &amp; trade listings</span>
                    </li>
                  </ul>
                </div>
                <footer className="pt-gutter-md border-t border-light-outline-variant">
                  <button
                    type="button"
                    onClick={() => handleSelectServiceAndScroll('Local SEO Growth ($600/mo)')}
                    className="inline-flex items-center justify-center w-full px-gutter-md py-2.5 rounded bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container transition-colors duration-120 cursor-pointer"
                  >
                    Review Authority Plan
                  </button>
                </footer>
              </article>
            </div>
          </div>
        </section>

        {/* How It Works (5 Steps) */}
        <section
          id="how-it-works"
          className="bg-light-surface py-section border-b border-light-outline-variant"
        >
          <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <div className="max-w-2xl flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface">
                How It Works
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                A straightforward five-step process from initial website review to ongoing local
                search growth.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-gutter-md items-stretch">
              <div className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-sm text-light-secondary">Step 1</span>
                <h3 className="font-label text-label-md text-light-on-surface">
                  Submit your website.
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Share your domain, service area, and trade in our short review form.
                </p>
              </div>
              <div className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-sm text-light-secondary">Step 2</span>
                <h3 className="font-label text-label-md text-light-on-surface">
                  We analyze opportunities.
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  We inspect your technical health, service pages, GBP, and top local competitors.
                </p>
              </div>
              <div className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-sm text-light-secondary">Step 3</span>
                <h3 className="font-label text-label-md text-light-on-surface">
                  Receive an action plan.
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Get a prioritized list of high-impact fixes—written in plain language.
                </p>
              </div>
              <div className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-sm text-light-secondary">Step 4</span>
                <h3 className="font-label text-label-md text-light-on-surface">
                  Implement improvements.
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  We execute on-page, technical, and local profile upgrades on your schedule.
                </p>
              </div>
              <div className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-sm text-light-secondary">Step 5</span>
                <h3 className="font-label text-label-md text-light-on-surface">
                  Monitor progress.
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Track local keyword rankings, search impressions, and lead actions monthly.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Case Studies Template Section (Strictly No Fabricated Results) */}
        <section
          id="case-studies"
          className="bg-light-surface-container-low py-section border-b border-light-outline-variant"
        >
          <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
              <div className="max-w-2xl flex flex-col gap-gutter-sm">
                <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface">
                  Case Study Framework
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                  We only publish verified client outcomes. Below is the exact structure we use to
                  document real project results.
                </p>
              </div>
              <span className="self-start md:self-auto font-mono text-mono-sm text-light-on-surface-variant">
                Template · Verified Data Only
              </span>
            </div>

            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg lg:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
              <div className="lg:col-span-7 flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center gap-gutter-sm font-mono text-mono-sm text-light-on-surface-variant">
                  <span className="font-label text-label-sm text-light-on-secondary-container bg-light-secondary-container px-2.5 py-1 rounded">
                    Placeholder Template
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Niche: Carpet Cleaning (US Metro)</span>
                </div>
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  [Client Business Name] — Local Search &amp; Service Page Rebuild
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  [Placeholder Summary: Brief overview of the client&apos;s starting website state,
                  target service area, and primary local SEO bottlenecks identified during the
                  initial audit.]
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-xs">
                  <div className="bg-light-surface-container-low rounded p-gutter-md border border-light-outline-variant">
                    <p className="font-label text-label-md text-light-on-surface mb-1">
                      Initial Findings
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                      [Placeholder: e.g., Unoptimized service URLs, missing GBP secondary categories,
                      slow mobile LCP]
                    </p>
                  </div>
                  <div className="bg-light-surface-container-low rounded p-gutter-md border border-light-outline-variant">
                    <p className="font-label text-label-md text-light-on-surface mb-1">
                      Work Executed
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                      [Placeholder: e.g., Dedicated city + service pages, internal linking, citation
                      cleanup]
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
                <div>
                  <p className="font-label text-label-md text-light-on-surface">
                    Verified Outcome Slots
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty mt-1">
                    Populated only with verified Google Search Console &amp; GBP data.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-gutter-md">
                  <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-md">
                    <p className="font-label text-label-sm text-light-on-surface-variant">
                      Organic Clicks
                    </p>
                    <p className="font-headline text-headline-md text-light-on-surface tabular-nums mt-1">
                      [TBD]
                    </p>
                  </div>
                  <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-md">
                    <p className="font-label text-label-sm text-light-on-surface-variant">
                      Map Pack Calls
                    </p>
                    <p className="font-headline text-headline-md text-light-on-surface tabular-nums mt-1">
                      [TBD]
                    </p>
                  </div>
                  <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-md">
                    <p className="font-label text-label-sm text-light-on-surface-variant">
                      Top-3 Keywords
                    </p>
                    <p className="font-headline text-headline-md text-light-on-surface tabular-nums mt-1">
                      [TBD]
                    </p>
                  </div>
                  <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-md">
                    <p className="font-label text-label-sm text-light-on-surface-variant">
                      Timeframe
                    </p>
                    <p className="font-headline text-headline-md text-light-on-surface tabular-nums mt-1">
                      [TBD]
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* Pricing Section */}
        <section
          id="pricing"
          className="bg-light-surface py-section border-b border-light-outline-variant"
        >
          <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <div className="max-w-2xl flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface">
                Transparent Pricing &amp; Scope
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                Start with a one-time $100 SEO audit or choose a monthly local SEO package with
                clear deliverables.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {/* Package 1: SEO Audit */}
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface-variant">
                      One-Time Diagnostic
                    </span>
                    <h3 className="font-headline text-headline-md text-light-on-surface">
                      SEO Audit
                    </h3>
                    <div className="flex items-baseline gap-gutter-xs pt-gutter-xs">
                      <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                        $100
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        one-time
                      </span>
                    </div>
                  </header>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Ideal if you want a complete technical and local diagnostic before committing to
                    monthly work.
                  </p>
                  <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface pt-gutter-sm border-t border-light-outline-variant">
                    <li className="flex items-start gap-gutter-sm">
                      <CheckCircle2
                        className="w-4 h-4 text-light-secondary shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>Technical SEO analysis</span>
                    </li>
                    <li className="flex items-start gap-gutter-sm">
                      <CheckCircle2
                        className="w-4 h-4 text-light-secondary shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>On-page SEO analysis</span>
                    </li>
                    <li className="flex items-start gap-gutter-sm">
                      <CheckCircle2
                        className="w-4 h-4 text-light-secondary shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>Competitor analysis</span>
                    </li>
                    <li className="flex items-start gap-gutter-sm">
                      <CheckCircle2
                        className="w-4 h-4 text-light-secondary shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>Backlink profile analysis</span>
                    </li>
                    <li className="flex items-start gap-gutter-sm">
                      <CheckCircle2
                        className="w-4 h-4 text-light-secondary shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>Actionable recommendations</span>
                    </li>
                  </ul>
                </div>
                <footer className="pt-gutter-md">
                  <button
                    type="button"
                    onClick={() => onNavigate('/seo-audit')}
                    className="inline-flex items-center justify-center w-full px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-120 cursor-pointer"
                  >
                    Order $100 SEO Audit
                  </button>
                </footer>
              </article>

              {/* Package 2: Local SEO Starter */}
              <article className="h-full bg-light-surface-container-lowest border-2 border-light-secondary rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-label text-label-md text-light-secondary">
                        Most Popular
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        Single-Location
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-md text-light-on-surface">
                      Local SEO Starter
                    </h3>
                    <div className="flex items-baseline gap-gutter-xs pt-gutter-xs">
                      <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                        $400
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        /month
                      </span>
                    </div>
                  </header>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Core monthly optimization for local carpet cleaners and home-service businesses
                    building steady search visibility.
                  </p>
                  <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface pt-gutter-sm border-t border-light-outline-variant">
                    <li className="flex items-start gap-gutter-sm">
                      <CheckCircle2
                        className="w-4 h-4 text-light-secondary shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>Google Business Profile optimization</span>
                    </li>
                    <li className="flex items-start gap-gutter-sm">
                      <CheckCircle2
                        className="w-4 h-4 text-light-secondary shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>Up to 4 existing pages optimized</span>
                    </li>
                    <li className="flex items-start gap-gutter-sm">
                      <CheckCircle2
                        className="w-4 h-4 text-light-secondary shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>Local keyword research</span>
                    </li>
                    <li className="flex items-start gap-gutter-sm">
                      <CheckCircle2
                        className="w-4 h-4 text-light-secondary shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>Internal linking improvements</span>
                    </li>
                    <li className="flex items-start gap-gutter-sm">
                      <CheckCircle2
                        className="w-4 h-4 text-light-secondary shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>Citation consistency checks</span>
                    </li>
                    <li className="flex items-start gap-gutter-sm">
                      <CheckCircle2
                        className="w-4 h-4 text-light-secondary shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>Monthly reporting</span>
                    </li>
                  </ul>
                </div>
                <footer className="pt-gutter-md">
                  <button
                    type="button"
                    onClick={() => handleSelectServiceAndScroll('Local SEO Starter ($400/mo)')}
                    className="inline-flex items-center justify-center w-full px-gutter-lg py-3 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-95 transition-opacity duration-120 cursor-pointer"
                  >
                    Choose Starter Plan
                  </button>
                </footer>
              </article>

              {/* Package 3: Local SEO Growth */}
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface-variant">
                      Competitive Markets
                    </span>
                    <h3 className="font-headline text-headline-md text-light-on-surface">
                      Local SEO Growth
                    </h3>
                    <div className="flex items-baseline gap-gutter-xs pt-gutter-xs">
                      <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                        $600
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        /month
                      </span>
                    </div>
                  </header>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Expanded page optimization, local content strategy, and link acquisition for
                    metro areas with stronger competition.
                  </p>
                  <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface pt-gutter-sm border-t border-light-outline-variant">
                    <li className="flex items-start gap-gutter-sm">
                      <CheckCircle2
                        className="w-4 h-4 text-light-secondary shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>Everything in Starter</span>
                    </li>
                    <li className="flex items-start gap-gutter-sm">
                      <CheckCircle2
                        className="w-4 h-4 text-light-secondary shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>Up to 8 existing pages optimized</span>
                    </li>
                    <li className="flex items-start gap-gutter-sm">
                      <CheckCircle2
                        className="w-4 h-4 text-light-secondary shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>Local content strategy</span>
                    </li>
                    <li className="flex items-start gap-gutter-sm">
                      <CheckCircle2
                        className="w-4 h-4 text-light-secondary shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>Competitor monitoring</span>
                    </li>
                    <li className="flex items-start gap-gutter-sm">
                      <CheckCircle2
                        className="w-4 h-4 text-light-secondary shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>Link acquisition strategy</span>
                    </li>
                    <li className="flex items-start gap-gutter-sm">
                      <CheckCircle2
                        className="w-4 h-4 text-light-secondary shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>Monthly performance reporting</span>
                    </li>
                  </ul>
                </div>
                <footer className="pt-gutter-md">
                  <button
                    type="button"
                    onClick={() => handleSelectServiceAndScroll('Local SEO Growth ($600/mo)')}
                    className="inline-flex items-center justify-center w-full px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-120 cursor-pointer"
                  >
                    Choose Growth Plan
                  </button>
                </footer>
              </article>
            </div>
          </div>
        </section>

        {/* FAQ Section (All 7 Exact Questions) */}
        <section
          id="faq"
          className="bg-light-surface-container-low py-section border-b border-light-outline-variant"
        >
          <div className="max-w-4xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface">
                Frequently Asked Questions
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                Straightforward answers about timelines, deliverables, and how we work together.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              {FAQS.map((item, idx) => {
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
                      <span className="font-title text-title-md text-light-on-surface">{item.q}</span>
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

        {/* Final CTA + Lead Generation Form */}
        <section id="lead-form" className="bg-light-surface py-section">
          <div className="max-w-6xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
                Ready to Improve Your Local Search Visibility?
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Submit your website below for a practical, no-pressure SEO review. We will look at
                your service pages, local keywords, and Google Business Profile setup and follow up
                with clear next steps.
              </p>
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm mt-gutter-sm">
                <p className="font-title text-title-md text-light-on-surface">
                  What happens after you submit?
                </p>
                <ol className="flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-surface-variant">
                  <li className="flex items-start gap-gutter-sm">
                    <span className="font-mono text-mono-sm text-light-secondary font-semibold shrink-0">
                      01.
                    </span>
                    <span>We manually review your website &amp; local market</span>
                  </li>
                  <li className="flex items-start gap-gutter-sm">
                    <span className="font-mono text-mono-sm text-light-secondary font-semibold shrink-0">
                      02.
                    </span>
                    <span>We identify top missed local ranking opportunities</span>
                  </li>
                  <li className="flex items-start gap-gutter-sm">
                    <span className="font-mono text-mono-sm text-light-secondary font-semibold shrink-0">
                      03.
                    </span>
                    <span>You receive a concise summary by email</span>
                  </li>
                </ol>
              </div>
            </div>

            <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg lg:p-gutter-xl shadow-sm">
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
                {/* Honeypot Spam Protection */}
                <div className="hidden" aria-hidden="true">
                  <label>
                    Leave this field empty{' '}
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
                      placeholder="Jordan Miller"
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
                      placeholder="Summit Carpet Cleaning"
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
                      placeholder="jordan@summitcarpet.com"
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
                      placeholder="https://summitcarpet.com"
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
                      placeholder="Columbus, OH"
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
                    Service interested in *
                  </span>
                  <select
                    name="serviceInterested"
                    required
                    value={serviceInterested}
                    onChange={(e) => setServiceInterested(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
                  >
                    <option value="Free SEO Review">Free SEO Review</option>
                    <option value="SEO Audit ($100 one-time)">SEO Audit ($100 one-time)</option>
                    <option value="Local SEO Starter ($400/mo)">
                      Local SEO Starter ($400/mo)
                    </option>
                    <option value="Local SEO Growth ($600/mo)">Local SEO Growth ($600/mo)</option>
                  </select>
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Additional information
                  </span>
                  <textarea
                    name="additionalInfo"
                    rows={3}
                    value={additionalInfo}
                    onChange={(e) => setAdditionalInfo(e.target.value)}
                    placeholder="Tell us about your target cities, current website challenges, or goals..."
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
                    I agree to receive my SEO review and related follow-up via email. We respect
                    your privacy and never sell or share your business details.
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
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-offset-2 transition-opacity duration-120 cursor-pointer"
                >
                  <span>Request Your Free SEO Review</span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-light-primary text-light-on-primary py-gutter-xl border-t border-light-outline-variant">
        <div className="max-w-6xl mx-auto px-page-margin flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-headline text-title-lg">LocalRank Pro</span>
            <p className="font-body text-body-sm text-light-on-primary-container">
              Independent Local SEO Services for US Carpet Cleaning &amp; Home Service Businesses.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-lg font-label text-label-md text-light-on-primary-container">
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('services');
              }}
              className="hover:text-light-on-primary transition-colors"
            >
              Services
            </a>
            <a
              href="#pricing"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('pricing');
              }}
              className="hover:text-light-on-primary transition-colors"
            >
              Pricing
            </a>
            <button
              type="button"
              onClick={() => onNavigate('/seo-audit')}
              className="hover:text-light-on-primary transition-colors cursor-pointer"
            >
              $100 SEO Audit
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/admin')}
              className="hover:text-light-on-primary transition-colors cursor-pointer"
            >
              Admin Portal
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
