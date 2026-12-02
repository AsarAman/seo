import { useState, useEffect } from 'react';
import { ShieldCheck, Search } from 'lucide-react';
import { Lead, LeadStatus } from '../types/leads';
import { AppRoute } from './Homepage';

interface AdminLeadsPageProps {
  leads: Lead[];
  onNavigate: (route: AppRoute) => void;
  onUpdateLead: (id: string, status: LeadStatus, notes: string) => void;
}

const STATUS_BADGE_CLASS: Record<LeadStatus, string> = {
  New: 'bg-light-secondary-container text-light-on-secondary-container',
  Contacted: 'bg-light-tertiary-container text-light-on-tertiary-container',
  Qualified: 'bg-light-primary text-light-on-primary',
  Converted: 'bg-light-secondary text-light-on-secondary',
  Rejected: 'bg-light-error-container text-light-on-error-container',
};

const ALL_STATUSES: LeadStatus[] = ['New', 'Contacted', 'Qualified', 'Converted', 'Rejected'];

export function AdminLeadsPage({ leads, onNavigate, onUpdateLead }: AdminLeadsPageProps) {
  const [selectedId, setSelectedId] = useState<string>(leads[0]?.id || '');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | LeadStatus>('All');

  const selectedLead = leads.find((l) => l.id === selectedId) || leads[0] || null;

  const [draftStatus, setDraftStatus] = useState<LeadStatus>(selectedLead?.status || 'New');
  const [draftNotes, setDraftNotes] = useState<string>(selectedLead?.notes || '');
  const [saveConfirm, setSaveConfirm] = useState(false);

  // Sync inspector draft state when selected lead changes
  useEffect(() => {
    if (selectedLead) {
      setDraftStatus(selectedLead.status);
      setDraftNotes(selectedLead.notes || '');
    }
  }, [selectedLead?.id]);

  const filteredLeads = leads.filter((l) => {
    const matchesStatus = statusFilter === 'All' || l.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      l.businessName.toLowerCase().includes(q) ||
      l.websiteUrl.toLowerCase().includes(q) ||
      l.businessLocation.toLowerCase().includes(q) ||
      l.fullName.toLowerCase().includes(q) ||
      l.businessType.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const totalCount = leads.length;
  const newCount = leads.filter((l) => l.status === 'New').length;
  const qualifiedCount = leads.filter((l) => l.status === 'Qualified').length;
  const convertedCount = leads.filter((l) => l.status === 'Converted').length;

  const handleSelectRow = (id: string) => {
    setSelectedId(id);
    setSaveConfirm(false);
    const target = leads.find((l) => l.id === id);
    if (target) {
      setDraftStatus(target.status);
      setDraftNotes(target.notes || '');
    }
  };

  const handleSave = () => {
    if (!selectedLead) return;
    onUpdateLead(selectedLead.id, draftStatus, draftNotes);
    setSaveConfirm(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface-container-low text-light-on-surface">
      {/* Admin Top Navigation */}
      <header className="sticky top-0 z-40 bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-6xl mx-auto px-page-margin h-16 flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <div className="w-8 h-8 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="flex flex-wrap items-center gap-gutter-xs min-w-0">
              <span className="font-headline text-title-md text-light-on-surface whitespace-nowrap">
                LocalRank Admin
              </span>
              <span className="px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm whitespace-nowrap">
                Protected
              </span>
            </div>
          </div>

          <nav aria-label="Admin navigation" className="flex items-center gap-gutter-md shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface transition-colors cursor-pointer whitespace-nowrap"
            >
              Homepage
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/seo-audit')}
              className="font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface transition-colors cursor-pointer whitespace-nowrap"
            >
              /seo-audit
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">
        {/* KPI Strip */}
        <section
          className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md"
          aria-label="Lead pipeline summary"
        >
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md">
            <p className="font-label text-label-md text-light-on-surface-variant">Total Leads</p>
            <p className="font-headline text-headline-lg text-light-on-surface tabular-nums mt-1">
              {totalCount}
            </p>
          </div>
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md">
            <p className="font-label text-label-md text-light-on-surface-variant">
              New / Uncontacted
            </p>
            <p className="font-headline text-headline-lg text-light-secondary tabular-nums mt-1">
              {newCount}
            </p>
          </div>
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md">
            <p className="font-label text-label-md text-light-on-surface-variant">Qualified</p>
            <p className="font-headline text-headline-lg text-light-on-surface tabular-nums mt-1">
              {qualifiedCount}
            </p>
          </div>
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md">
            <p className="font-label text-label-md text-light-on-surface-variant">Converted</p>
            <p className="font-headline text-headline-lg text-light-secondary tabular-nums mt-1">
              {convertedCount}
            </p>
          </div>
        </section>

        {/* Main Workspace: Table + Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          {/* Leads Table Column */}
          <section className="lg:col-span-8 flex flex-col gap-gutter-md">
            {/* Filter Toolbar */}
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-gutter-sm">
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search business, website URL, or city..."
                  className="w-full pl-10 pr-3 py-2 rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-body-sm placeholder:text-light-on-surface-variant focus:border-light-secondary focus-visible:ring-2 focus-visible:ring-light-primary focus:outline-none"
                />
              </div>
              <select
                aria-label="Filter by status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as 'All' | LeadStatus)}
                className="px-3 py-2 rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-md focus:border-light-secondary focus-visible:ring-2 focus-visible:ring-light-primary focus:outline-none"
              >
                <option value="All">All Statuses</option>
                {ALL_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            {/* Interactive Leads Table */}
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                    <tr>
                      <th
                        scope="col"
                        className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant"
                      >
                        Business &amp; Trade
                      </th>
                      <th
                        scope="col"
                        className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant"
                      >
                        Website URL
                      </th>
                      <th
                        scope="col"
                        className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant"
                      >
                        Service Interest
                      </th>
                      <th
                        scope="col"
                        className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant"
                      >
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant">
                    {filteredLeads.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-gutter-md py-8 text-center">
                          <p className="font-body text-body-sm text-light-on-surface-variant">
                            No leads match your current search or status filter.
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setSearchQuery('');
                              setStatusFilter('All');
                            }}
                            className="mt-2 inline-flex items-center px-3 py-1.5 rounded bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container cursor-pointer"
                          >
                            Clear Filters
                          </button>
                        </td>
                      </tr>
                    ) : (
                      filteredLeads.map((lead) => {
                        const isSelected = selectedLead?.id === lead.id;
                        return (
                          <tr
                            key={lead.id}
                            onClick={() => handleSelectRow(lead.id)}
                            className={`cursor-pointer transition-colors duration-120 ${
                              isSelected
                                ? 'bg-light-surface-container-low'
                                : 'hover:bg-light-surface-container-low/60'
                            }`}
                          >
                            <td className="px-gutter-md py-3">
                              <p className="font-title text-title-md text-light-on-surface">
                                {lead.businessName}
                              </p>
                              <p className="font-body text-body-sm text-light-on-surface-variant">
                                {lead.businessType} · {lead.businessLocation}
                              </p>
                            </td>
                            <td className="px-gutter-md py-3 font-mono text-mono-sm text-light-secondary">
                              {lead.websiteUrl.replace(/^https?:\/\//, '')}
                            </td>
                            <td className="px-gutter-md py-3 font-body text-body-sm text-light-on-surface">
                              {lead.serviceInterested}
                            </td>
                            <td className="px-gutter-md py-3">
                              <span
                                className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ${
                                  STATUS_BADGE_CLASS[lead.status]
                                }`}
                              >
                                {lead.status}
                              </span>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Lead Detail & Notes Inspector */}
          <aside className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                Lead Inspector
              </h2>
              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                {selectedLead ? selectedLead.createdAt : '—'}
              </span>
            </div>

            {selectedLead ? (
              <div className="flex flex-col gap-gutter-md">
                <div>
                  <p className="font-title text-title-lg text-light-on-surface">
                    {selectedLead.businessName}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {selectedLead.fullName} · {selectedLead.businessEmail}
                  </p>
                </div>

                <div className="bg-light-surface-container-low rounded p-gutter-sm border border-light-outline-variant flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Website
                    </span>
                    <span className="font-mono text-mono-sm text-light-secondary truncate">
                      {selectedLead.websiteUrl.replace(/^https?:\/\//, '')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Location
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface text-right">
                      {selectedLead.businessLocation} ({selectedLead.businessType})
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Service
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface text-right">
                      {selectedLead.serviceInterested}
                    </span>
                  </div>
                </div>

                {selectedLead.additionalInfo && (
                  <div className="bg-light-surface-container-low rounded p-gutter-sm border border-light-outline-variant flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Submitted Details
                    </span>
                    <p className="font-body text-body-sm text-light-on-surface text-pretty">
                      {selectedLead.additionalInfo}
                    </p>
                  </div>
                )}

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Lead Status
                  </span>
                  <select
                    value={draftStatus}
                    onChange={(e) => {
                      setDraftStatus(e.target.value as LeadStatus);
                      setSaveConfirm(false);
                    }}
                    className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-secondary focus-visible:ring-2 focus-visible:ring-light-primary focus:outline-none"
                  >
                    {ALL_STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Internal Notes
                  </span>
                  <textarea
                    rows={4}
                    value={draftNotes}
                    onChange={(e) => {
                      setDraftNotes(e.target.value);
                      setSaveConfirm(false);
                    }}
                    placeholder="Add audit observations, call notes, or follow-up dates..."
                    className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-sm placeholder:text-light-on-surface-variant/60 focus:border-light-secondary focus-visible:ring-2 focus-visible:ring-light-primary focus:outline-none"
                  />
                </label>

                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex items-center justify-center gap-gutter-xs w-full px-gutter-md py-2.5 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-offset-2 transition-opacity cursor-pointer"
                >
                  <span>Save Status &amp; Notes</span>
                </button>

                {saveConfirm && (
                  <p className="font-body text-body-sm text-light-secondary" role="status">
                    Changes saved to pipeline.
                  </p>
                )}
              </div>
            ) : (
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Select a lead from the table to inspect details.
              </p>
            )}
          </aside>
        </div>
      </main>
    </div>
  );
}
