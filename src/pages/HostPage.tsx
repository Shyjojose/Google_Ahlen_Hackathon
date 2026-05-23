import React, { useState } from 'react';
import type { VolunteerOpportunity } from '../types';
import { useLang } from '../i18n/LanguageContext';

interface HostPageProps {
  opportunities: VolunteerOpportunity[];
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onAddOpportunity: (opp: VolunteerOpportunity) => void;
  onDelete: (id: string) => void;
  onToast: (message: string, type: 'success' | 'error' | 'info') => void;
}

const CATEGORY_LABELS: Record<VolunteerOpportunity['category'], string> = {
  social: 'Social',
  education: 'Education',
  environment: 'Environment',
  health: 'Health & Sports',
  culture: 'Culture',
};

const CATEGORY_ICONS: Record<VolunteerOpportunity['category'], string> = {
  social: '🤝',
  education: '📚',
  environment: '🌿',
  health: '⚽',
  culture: '🎨',
};

const COMMUNITIES = [
  { id: 'com-001', name: 'Youth Center Ahlen', icon: '🧑‍🤝‍🧑' },
  { id: 'com-002', name: 'Green Ahlen Initiative', icon: '🌿' },
  { id: 'com-003', name: 'Tafel Ahlen Food Bank', icon: '🥦' },
];

interface EventForm {
  title: string;
  description: string;
  organization: string;
  category: VolunteerOpportunity['category'];
  spotsRequired: string;
  reward: string;
  date: string;
  duration: string;
  alertCommunities: string[];
}

const defaultForm: EventForm = {
  title: '',
  description: '',
  organization: '',
  category: 'social',
  spotsRequired: '5',
  reward: '20',
  date: new Date(Date.now() + 7 * 24 * 3600 * 1000).toISOString().split('T')[0],
  duration: '2',
  alertCommunities: [],
};

const HostPage: React.FC<HostPageProps> = ({
  opportunities,
  onApprove,
  onReject,
  onAddOpportunity,
  onDelete,
  onToast,
}) => {
  const { t, lang } = useLang();
  const [sendingMap, setSendingMap] = useState<Record<string, boolean>>({});
  const [sentMap, setSentMap] = useState<Record<string, boolean>>({});
  const [confirmingMap, setConfirmingMap] = useState<Record<string, boolean>>({});
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [form, setForm] = useState<EventForm>(defaultForm);
  const [formErrors, setFormErrors] = useState<Partial<EventForm>>({});
  const [creating, setCreating] = useState(false);

  const pendingApps = opportunities.filter((opp) => opp.status === 'pending');
  const activeOpps = opportunities.filter((opp) => opp.status !== 'approved' && !opp.logged);

  const isHostCreated = (id: string) => id.startsWith('opp-host-');

  const handleConfirmCancel = (id: string) =>
    setConfirmingMap((prev) => ({ ...prev, [id]: true }));

  const handleCancelAbort = (id: string) =>
    setConfirmingMap((prev) => ({ ...prev, [id]: false }));

  const handleConfirmedDelete = (id: string) => {
    setConfirmingMap((prev) => ({ ...prev, [id]: false }));
    onDelete(id);
  };

  // ── Send Invites handler ─────────────────────────────────────────────────────
  const handleSendInvites = async (opp: VolunteerOpportunity) => {
    if (sendingMap[opp.id] || sentMap[opp.id]) return;
    setSendingMap((prev) => ({ ...prev, [opp.id]: true }));
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSendingMap((prev) => ({ ...prev, [opp.id]: false }));
    setSentMap((prev) => ({ ...prev, [opp.id]: true }));
    const msg =
      lang === 'en'
        ? `✉️ Recruitment invites sent to local students for "${opp.title}"!`
        : `✉️ Einladungen zur Rekrutierung an lokale Schüler für "${opp.title}" gesendet!`;
    onToast(msg, 'success');
    setTimeout(() => setSentMap((prev) => ({ ...prev, [opp.id]: false })), 3000);
  };

  // ── Form helpers ─────────────────────────────────────────────────────────────
  const setField = <K extends keyof EventForm>(key: K, value: EventForm[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setFormErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const toggleCommunity = (id: string) => {
    setForm((prev) => ({
      ...prev,
      alertCommunities: prev.alertCommunities.includes(id)
        ? prev.alertCommunities.filter((c) => c !== id)
        : [...prev.alertCommunities, id],
    }));
  };

  const validateForm = (): boolean => {
    const errors: Partial<EventForm> = {};
    if (!form.title.trim()) errors.title = 'Event name is required.';
    if (!form.description.trim()) errors.description = 'Description is required.';
    if (!form.organization.trim()) errors.organization = 'Organizer is required.';
    if (!form.spotsRequired || Number(form.spotsRequired) < 1)
      errors.spotsRequired = 'At least 1 spot required.';
    if (!form.reward || Number(form.reward) < 1)
      errors.reward = 'Points must be at least 1.';
    if (!form.duration || Number(form.duration) < 1)
      errors.duration = 'Duration must be at least 1 hour.';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCreate = async () => {
    if (!validateForm()) return;
    setCreating(true);
    await new Promise((r) => setTimeout(r, 900));

    const newOpp: VolunteerOpportunity = {
      id: `opp-host-${Date.now()}`,
      title: form.title.trim(),
      organization: form.organization.trim(),
      category: form.category,
      date: form.date,
      duration: Number(form.duration),
      reward: Number(form.reward),
      spotsLeft: Number(form.spotsRequired),
      description: form.description.trim(),
      icon: CATEGORY_ICONS[form.category],
      logged: false,
      status: 'idle',
    };

    onAddOpportunity(newOpp);

    if (form.alertCommunities.length > 0) {
      const communityNames = form.alertCommunities
        .map((id) => COMMUNITIES.find((c) => c.id === id)?.name)
        .filter(Boolean)
        .join(', ');
      onToast(`📣 Alerts sent to: ${communityNames}`, 'info');
    }

    setForm(defaultForm);
    setCreating(false);
    setShowCreateForm(false);
  };

  // ── Shared input style ───────────────────────────────────────────────────────
  const inputStyle: React.CSSProperties = {
    width: '100%',
    background: 'var(--bg-surface)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-sm)',
    color: 'var(--text-primary)',
    padding: '10px 14px',
    fontSize: '0.9rem',
    fontFamily: 'var(--font-body)',
    outline: 'none',
    transition: 'border-color 0.2s',
    boxSizing: 'border-box',
  };
  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '0.78rem',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    color: 'var(--text-secondary)',
    marginBottom: '6px',
  };
  const errorStyle: React.CSSProperties = {
    fontSize: '0.75rem',
    color: '#ef4444',
    marginTop: '4px',
  };

  return (
    <main className="page-wrapper" id="host-page">
      <div className="page-hero">
        <h1 className="page-title">{t('host_portal_title')}</h1>
        <p className="page-subtitle">{t('host_portal_subtitle')}</p>
      </div>

      <div className="container">

        {/* ── CREATE NEW EVENT ─────────────────────────────────────────── */}
        <section style={{ marginBottom: '48px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '12px', marginBottom: '20px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700 }}>
              ✨ Create New Event
            </h2>
            <button
              className={`btn btn--primary btn--sm`}
              onClick={() => setShowCreateForm((v) => !v)}
              id="toggle-create-event-btn"
              style={{ gap: '6px' }}
            >
              {showCreateForm ? '✕ Cancel' : '＋ New Event'}
            </button>
          </div>

          {showCreateForm && (
            <div
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-active)',
                borderRadius: 'var(--radius-xl)',
                padding: '32px',
                boxShadow: 'var(--shadow-card)',
                animation: 'toastIn 0.3s cubic-bezier(0.34,1.56,0.64,1) both',
              }}
            >
              {/* Row 1 — Event Name & Organizer */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                <div>
                  <label style={labelStyle}>Event Name *</label>
                  <input
                    id="event-title"
                    style={{ ...inputStyle, borderColor: formErrors.title ? '#ef4444' : undefined }}
                    placeholder="e.g. Senior Companion Visit"
                    value={form.title}
                    onChange={(e) => setField('title', e.target.value)}
                  />
                  {formErrors.title && <p style={errorStyle}>⚠ {formErrors.title}</p>}
                </div>
                <div>
                  <label style={labelStyle}>Organizer / Organization *</label>
                  <input
                    id="event-org"
                    style={{ ...inputStyle, borderColor: formErrors.organization ? '#ef4444' : undefined }}
                    placeholder="e.g. AWO Ahlen Social Services"
                    value={form.organization}
                    onChange={(e) => setField('organization', e.target.value)}
                  />
                  {formErrors.organization && <p style={errorStyle}>⚠ {formErrors.organization}</p>}
                </div>
              </div>

              {/* Description */}
              <div style={{ marginBottom: '20px' }}>
                <label style={labelStyle}>Description *</label>
                <textarea
                  id="event-description"
                  rows={3}
                  style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6, borderColor: formErrors.description ? '#ef4444' : undefined }}
                  placeholder="Describe what volunteers will be doing…"
                  value={form.description}
                  onChange={(e) => setField('description', e.target.value)}
                />
                {formErrors.description && <p style={errorStyle}>⚠ {formErrors.description}</p>}
              </div>

              {/* Row 2 — Category, Spots, Points, Duration, Date */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '16px', marginBottom: '20px' }}>
                <div>
                  <label style={labelStyle}>Category</label>
                  <select
                    id="event-category"
                    style={{ ...inputStyle, cursor: 'pointer' }}
                    value={form.category}
                    onChange={(e) => setField('category', e.target.value as VolunteerOpportunity['category'])}
                  >
                    {(Object.keys(CATEGORY_LABELS) as VolunteerOpportunity['category'][]).map((cat) => (
                      <option key={cat} value={cat}>
                        {CATEGORY_ICONS[cat]} {CATEGORY_LABELS[cat]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={labelStyle}>People Required *</label>
                  <input
                    id="event-spots"
                    type="number"
                    min={1}
                    style={{ ...inputStyle, borderColor: formErrors.spotsRequired ? '#ef4444' : undefined }}
                    value={form.spotsRequired}
                    onChange={(e) => setField('spotsRequired', e.target.value)}
                  />
                  {formErrors.spotsRequired && <p style={errorStyle}>⚠ {formErrors.spotsRequired}</p>}
                </div>

                <div>
                  <label style={labelStyle}>₳ Points / Person *</label>
                  <input
                    id="event-reward"
                    type="number"
                    min={1}
                    style={{ ...inputStyle, borderColor: formErrors.reward ? '#ef4444' : undefined }}
                    value={form.reward}
                    onChange={(e) => setField('reward', e.target.value)}
                  />
                  {formErrors.reward && <p style={errorStyle}>⚠ {formErrors.reward}</p>}
                </div>

                <div>
                  <label style={labelStyle}>Duration (hours) *</label>
                  <input
                    id="event-duration"
                    type="number"
                    min={1}
                    style={{ ...inputStyle, borderColor: formErrors.duration ? '#ef4444' : undefined }}
                    value={form.duration}
                    onChange={(e) => setField('duration', e.target.value)}
                  />
                  {formErrors.duration && <p style={errorStyle}>⚠ {formErrors.duration}</p>}
                </div>

                <div>
                  <label style={labelStyle}>Date</label>
                  <input
                    id="event-date"
                    type="date"
                    style={inputStyle}
                    value={form.date}
                    onChange={(e) => setField('date', e.target.value)}
                  />
                </div>
              </div>

              {/* Community Alerts */}
              <div style={{ marginBottom: '28px' }}>
                <label style={labelStyle}>📣 Send Alert to Communities</label>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '8px' }}>
                  {COMMUNITIES.map((com) => {
                    const selected = form.alertCommunities.includes(com.id);
                    return (
                      <button
                        key={com.id}
                        type="button"
                        id={`community-alert-${com.id}`}
                        onClick={() => toggleCommunity(com.id)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '8px 16px',
                          borderRadius: '50px',
                          border: selected
                            ? '1px solid var(--color-gold)'
                            : '1px solid var(--border)',
                          background: selected
                            ? 'rgba(245,166,35,0.12)'
                            : 'var(--bg-surface)',
                          color: selected ? 'var(--color-gold-2)' : 'var(--text-secondary)',
                          fontWeight: selected ? 600 : 400,
                          fontSize: '0.85rem',
                          cursor: 'pointer',
                          transition: 'all 0.2s',
                          boxShadow: selected ? '0 0 0 1px rgba(245,166,35,0.3)' : 'none',
                        }}
                      >
                        <span>{com.icon}</span>
                        <span>{com.name}</span>
                        {selected && <span style={{ fontSize: '0.7rem', marginLeft: '2px' }}>✓</span>}
                      </button>
                    );
                  })}
                </div>
                {form.alertCommunities.length === 0 && (
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '8px' }}>
                    No communities selected — alerts won't be sent.
                  </p>
                )}
              </div>

              {/* Preview + Submit */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', paddingTop: '20px', borderTop: '1px solid var(--border)' }}>
                {/* Mini Preview */}
                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                  {[
                    { icon: CATEGORY_ICONS[form.category], label: CATEGORY_LABELS[form.category] },
                    { icon: '👥', label: `${form.spotsRequired || '0'} spots` },
                    { icon: '₳', label: `${form.reward || '0'} per participant` },
                    { icon: '⏱', label: `${form.duration || '0'}h` },
                  ].map((item) => (
                    <span
                      key={item.label}
                      className="volunteer-card__meta-item"
                      style={{ fontSize: '0.82rem' }}
                    >
                      {item.icon} {item.label}
                    </span>
                  ))}
                </div>

                <button
                  className={`btn btn--primary ${creating ? 'btn--loading' : ''}`}
                  onClick={handleCreate}
                  disabled={creating}
                  id="create-event-submit-btn"
                  style={{ minWidth: '180px' }}
                >
                  {creating ? <span className="btn__spinner" /> : '🚀 Publish Event'}
                </button>
              </div>
            </div>
          )}
        </section>

        {/* ── PENDING APPLICATIONS ─────────────────────────────────────── */}
        <section className="profile-section" style={{ marginBottom: '48px' }}>
          <h2
            className="profile-section__title"
            style={{ fontSize: '1.4rem', borderBottom: '1px solid var(--border)', paddingBottom: '12px' }}
          >
            📥 {t('host_pending_title')} ({pendingApps.length})
          </h2>

          {pendingApps.length === 0 ? (
            <div className="metric-box" style={{ padding: '32px', textAlign: 'center', background: 'var(--bg-card)' }}>
              <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: '12px' }}>💤</span>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{t('host_pending_empty')}</p>
            </div>
          ) : (
            <div className="card-grid" style={{ marginTop: '20px' }}>
              {pendingApps.map((opp) => (
                <div
                  key={opp.id}
                  className="volunteer-card"
                  style={{ borderLeft: '3px solid var(--color-amber)' }}
                >
                  <div className="volunteer-card__header">
                    <span className="volunteer-card__icon">{opp.icon}</span>
                    <span
                      className="volunteer-card__category"
                      style={{ borderColor: 'var(--color-amber)', color: 'var(--color-amber)' }}
                    >
                      {CATEGORY_LABELS[opp.category]}
                    </span>
                    <span
                      className="volunteer-card__logged-badge volunteer-card__logged-badge--pending"
                      style={{ marginLeft: 'auto' }}
                    >
                      ⏳ {t('vc_pending_btn')}
                    </span>
                  </div>

                  <h3 className="volunteer-card__title" style={{ marginTop: '8px' }}>
                    {opp.title}
                  </h3>
                  <p className="volunteer-card__org">🏢 {opp.organization}</p>

                  <div
                    style={{
                      background: 'var(--bg-surface)',
                      padding: '12px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border)',
                      marginTop: '8px',
                      fontSize: '0.85rem',
                    }}
                  >
                    <p style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>
                      👤 Applicant:{' '}
                      <span style={{ color: 'var(--color-gold-2)' }}>Lena Müller</span>
                    </p>
                    <p style={{ color: 'var(--text-muted)' }}>Gymnasium Student · Class 11</p>
                  </div>

                  <div className="volunteer-card__meta" style={{ marginTop: '12px' }}>
                    <span className="volunteer-card__meta-item">⏱ {opp.duration}h</span>
                    <span className="volunteer-card__meta-item">₳ {opp.reward} Taler</span>
                  </div>

                  <div
                    className="volunteer-card__footer"
                    style={{
                      marginTop: '16px',
                      display: 'flex',
                      gap: '10px',
                      justifyContent: 'flex-end',
                      borderTop: '1px solid var(--border)',
                      paddingTop: '12px',
                    }}
                  >
                    <button
                      className="btn btn--ghost btn--sm"
                      onClick={() => onReject(opp.id)}
                      style={{
                        background: 'rgba(239,68,68,0.1)',
                        color: '#ef4444',
                        border: '1px solid rgba(239,68,68,0.2)',
                      }}
                    >
                      {t('host_reject_btn')}
                    </button>
                    <button
                      className="btn btn--primary btn--sm"
                      onClick={() => onApprove(opp.id)}
                      style={{
                        background: 'linear-gradient(135deg, #10b981, #059669)',
                        color: '#ffffff',
                        border: 'none',
                        boxShadow: '0 4px 12px rgba(16,185,129,0.2)',
                      }}
                    >
                      ✓ {t('host_approve_btn')}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* ── RECRUITMENT / SPOTS ──────────────────────────────────────── */}
        <section className="profile-section">
          <h2
            className="profile-section__title"
            style={{ fontSize: '1.4rem', borderBottom: '1px solid var(--border)', paddingBottom: '12px' }}
          >
            📢 {t('host_all_title')}
          </h2>

          <div className="card-grid" style={{ marginTop: '20px' }}>
            {activeOpps.map((opp) => {
              const isSending = sendingMap[opp.id];
              const isSent = sentMap[opp.id];
              const isCancelled = opp.status === 'cancelled';
              const isConfirming = confirmingMap[opp.id];
              const canCancel = isHostCreated(opp.id) && !isCancelled;

              return (
                <div
                  key={opp.id}
                  className="volunteer-card"
                  style={isCancelled ? { opacity: 0.45, filter: 'grayscale(0.7)', pointerEvents: 'none' } : undefined}
                >
                  <div className="volunteer-card__header">
                    <span className="volunteer-card__icon">{opp.icon}</span>
                    <span className="volunteer-card__category">
                      {CATEGORY_LABELS[opp.category]}
                    </span>
                    {isCancelled ? (
                      <span
                        className="volunteer-card__logged-badge"
                        style={{
                          marginLeft: 'auto',
                          background: 'rgba(239,68,68,0.12)',
                          color: '#ef4444',
                          border: '1px solid rgba(239,68,68,0.3)',
                        }}
                      >
                        🚫 Cancelled
                      </span>
                    ) : (
                      <span
                        className="volunteer-card__logged-badge"
                        style={{
                          marginLeft: 'auto',
                          background: 'rgba(255,255,255,0.05)',
                          color: 'var(--text-secondary)',
                          border: '1px solid var(--border)',
                        }}
                      >
                        👥 {opp.spotsLeft} spots left
                      </span>
                    )}
                  </div>

                  <h3
                    className="volunteer-card__title"
                    style={{
                      marginTop: '8px',
                      textDecoration: isCancelled ? 'line-through' : 'none',
                      color: isCancelled ? 'var(--text-muted)' : undefined,
                    }}
                  >
                    {opp.title}
                  </h3>
                  <p className="volunteer-card__org">🏢 {opp.organization}</p>
                  <p className="volunteer-card__desc" style={{ fontSize: '0.82rem', marginTop: '4px' }}>
                    {opp.description}
                  </p>

                  {/* Inline cancel confirm */}
                  {isConfirming && (
                    <div
                      style={{
                        marginTop: '12px',
                        padding: '12px 16px',
                        background: 'rgba(239,68,68,0.08)',
                        border: '1px solid rgba(239,68,68,0.25)',
                        borderRadius: 'var(--radius-sm)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '12px',
                        animation: 'toastIn 0.2s ease both',
                      }}
                    >
                      <span style={{ fontSize: '0.85rem', color: '#ef4444', fontWeight: 600 }}>
                        ⚠️ Cancel this event?
                      </span>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          className="btn btn--ghost btn--sm"
                          onClick={() => handleCancelAbort(opp.id)}
                          style={{ fontSize: '0.78rem' }}
                        >
                          No, keep it
                        </button>
                        <button
                          className="btn btn--sm"
                          onClick={() => handleConfirmedDelete(opp.id)}
                          style={{
                            fontSize: '0.78rem',
                            background: 'rgba(239,68,68,0.15)',
                            color: '#ef4444',
                            border: '1px solid rgba(239,68,68,0.3)',
                          }}
                        >
                          Yes, Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  <div
                    className="volunteer-card__footer"
                    style={{
                      marginTop: '16px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      borderTop: '1px solid var(--border)',
                      paddingTop: '12px',
                    }}
                  >
                    <div className="volunteer-card__reward">
                      <span className="volunteer-card__reward-icon">₳</span>
                      <span className="volunteer-card__reward-amount" style={{ fontSize: '1.2rem' }}>
                        {opp.reward}
                      </span>
                    </div>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      {canCancel && (
                        <button
                          className="btn btn--ghost btn--sm"
                          onClick={() => handleConfirmCancel(opp.id)}
                          disabled={isConfirming}
                          style={{
                            fontSize: '0.78rem',
                            padding: '5px 12px',
                            color: '#ef4444',
                            borderColor: 'rgba(239,68,68,0.3)',
                            background: 'rgba(239,68,68,0.06)',
                          }}
                          id={`cancel-event-${opp.id}`}
                        >
                          🗑 Cancel
                        </button>
                      )}
                      <button
                        className={`btn btn--sm ${isSent ? 'btn--success' : 'btn--ghost'} ${
                          isSending ? 'btn--loading' : ''
                        }`}
                        onClick={() => handleSendInvites(opp)}
                        disabled={isSending || isSent || isCancelled}
                        style={{ fontSize: '0.82rem', padding: '6px 14px' }}
                      >
                        {isSending ? (
                          <span className="btn__spinner btn__spinner--sm" />
                        ) : isSent ? (
                          '✓ Sent!'
                        ) : (
                          `✉️ ${t('host_invite_btn')}`
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
};

export default HostPage;
