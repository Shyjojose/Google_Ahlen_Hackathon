import React, { useState, useMemo } from 'react';
import type { VolunteerOpportunity } from '../types';
import { useAuth } from '../auth/AuthContext';
import { useLang } from '../i18n/LanguageContext';
import VolunteerCard from '../components/VolunteerCard';

interface VolunteerPageProps {
  opportunities: VolunteerOpportunity[];
  onLog: (id: string) => void;
  onToast: (message: string, type: 'success' | 'error' | 'info') => void;
}

const CATEGORIES: Array<{ value: VolunteerOpportunity['category'] | 'all'; label: string; icon: string }> = [
  { value: 'all', label: 'All', icon: '✨' },
  { value: 'social', label: 'Social', icon: '🤝' },
  { value: 'education', label: 'Education', icon: '📚' },
  { value: 'environment', label: 'Environment', icon: '🌿' },
  { value: 'health', label: 'Health', icon: '⚽' },
  { value: 'culture', label: 'Culture', icon: '🎨' },
];

const VolunteerPage: React.FC<VolunteerPageProps> = ({ opportunities, onLog, onToast }) => {
  const { isAuthenticated, signIn } = useAuth();
  const { t } = useLang();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Search & filter state (only used when authenticated)
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<VolunteerOpportunity['category'] | 'all'>('all');

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    const ok = signIn(email, password);
    setLoading(false);
    if (!ok) {
      setError(t('volunteer_invalid_credentials'));
    } else {
      onToast(t('volunteer_welcome_toast'), 'success');
    }
  };

  const filteredOpportunities = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return opportunities.filter((opp) => {
      const matchesCategory = activeCategory === 'all' || opp.category === activeCategory;
      const matchesSearch =
        !q ||
        opp.title.toLowerCase().includes(q) ||
        opp.organization.toLowerCase().includes(q) ||
        opp.description.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [opportunities, searchQuery, activeCategory]);

  const clearFilters = () => {
    setSearchQuery('');
    setActiveCategory('all');
  };

  if (!isAuthenticated) {
    return (
      <main className="page-wrapper">
        <div className="page-hero">
          <h1 className="page-title">{t('volunteer_page_title')}</h1>
          <p className="page-subtitle">{t('volunteer_page_subtitle')}</p>
        </div>

        <div className="container">
          <div className="sign-in-gate">
            <div className="sign-in-gate__inner">
              <div className="sign-in-gate__icon">🤝</div>
              <h2 className="sign-in-gate__title">{t('volunteer_signin_title')}</h2>
              <p className="sign-in-gate__subtitle">{t('volunteer_signin_subtitle')}</p>

              <form className="sign-in-form" onSubmit={handleSignIn} id="sign-in-form" noValidate>
                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    {t('volunteer_email_label')}
                  </label>
                  <input
                    id="email"
                    type="email"
                    className="form-input"
                    placeholder={t('volunteer_email_placeholder')}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="password" className="form-label">
                    {t('volunteer_password_label')}
                  </label>
                  <input
                    id="password"
                    type="password"
                    className="form-input"
                    placeholder={t('volunteer_password_placeholder')}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                  />
                </div>

                {error && (
                  <div className="form-error" role="alert" aria-live="polite">
                    ⚠️ {error}
                  </div>
                )}

                <button
                  type="submit"
                  className={`btn btn--primary btn--full ${loading ? 'btn--loading' : ''}`}
                  disabled={loading}
                  id="sign-in-submit-btn"
                >
                  {loading ? <span className="btn__spinner" /> : t('volunteer_signin_btn')}
                </button>
              </form>

              <div className="sign-in-hint" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div>
                  <span className="sign-in-hint__label">{t('volunteer_signin_hint')}: </span>
                  <code className="sign-in-hint__code">{t('volunteer_signin_credentials')}</code>
                </div>
                <div>
                  <span className="sign-in-hint__label">{t('host_signin_hint')}: </span>
                  <code className="sign-in-hint__code">{t('host_signin_credentials')}</code>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="page-wrapper">
      <div className="page-hero">
        <h1 className="page-title">{t('volunteer_page_title')}</h1>
        <p className="page-subtitle">{t('volunteer_page_subtitle')}</p>
      </div>

      <section className="container" id="volunteer-opportunities">
        {/* Search & Filter Bar */}
        <div
          id="volunteer-search-bar"
          style={{ marginBottom: '28px', display: 'flex', flexDirection: 'column', gap: '14px' }}
        >
          {/* Search input */}
          <div style={{ position: 'relative' }}>
            <span
              style={{
                position: 'absolute',
                left: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                fontSize: '1rem',
                pointerEvents: 'none',
                opacity: 0.5,
              }}
            >
              🔍
            </span>
            <input
              id="volunteer-search-input"
              type="text"
              placeholder="Search by title, organisation or keyword…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: '12px',
                color: 'var(--text-primary)',
                padding: '12px 14px 12px 42px',
                fontSize: '0.95rem',
                fontFamily: 'var(--font-body)',
                outline: 'none',
                boxSizing: 'border-box',
                transition: 'border-color 0.2s, box-shadow 0.2s',
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-gold)';
                e.currentTarget.style.boxShadow = '0 0 0 3px rgba(245,166,35,0.12)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  color: 'var(--text-muted)',
                  padding: '4px',
                }}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          {/* Category chips */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }} role="group" aria-label="Filter by category">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  id={`filter-chip-${cat.value}`}
                  onClick={() => setActiveCategory(cat.value)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 16px',
                    borderRadius: '50px',
                    border: isActive ? '1px solid var(--color-gold)' : '1px solid var(--border)',
                    background: isActive ? 'rgba(245,166,35,0.14)' : 'var(--bg-card)',
                    color: isActive ? 'var(--color-gold-2, #d4a017)' : 'var(--text-secondary)',
                    fontWeight: isActive ? 700 : 400,
                    fontSize: '0.83rem',
                    cursor: 'pointer',
                    transition: 'all 0.18s',
                    boxShadow: isActive ? '0 0 0 1px rgba(245,166,35,0.25)' : 'none',
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Results count hint */}
        {(searchQuery || activeCategory !== 'all') && filteredOpportunities.length > 0 && (
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
            Showing{' '}
            <strong style={{ color: 'var(--text-secondary)' }}>{filteredOpportunities.length}</strong>{' '}
            result{filteredOpportunities.length !== 1 ? 's' : ''}
            {searchQuery && <> for "<em>{searchQuery}</em>"</>}
            {activeCategory !== 'all' && (
              <> in <em>{CATEGORIES.find((c) => c.value === activeCategory)?.label}</em></>
            )}
          </p>
        )}

        {/* Card Grid / Empty State */}
        {filteredOpportunities.length === 0 ? (
          <div
            id="volunteer-no-results"
            style={{
              textAlign: 'center',
              padding: '60px 24px',
              background: 'var(--bg-card)',
              borderRadius: '16px',
              border: '1px dashed var(--border)',
            }}
          >
            <span style={{ fontSize: '3rem', display: 'block', marginBottom: '16px' }}>🔍</span>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: '8px' }}>
              No matching opportunities
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '20px' }}>
              Try adjusting your search or changing the category filter.
            </p>
            <button
              className="btn btn--ghost btn--sm"
              onClick={clearFilters}
              id="clear-filters-btn"
              style={{ margin: '0 auto' }}
            >
              ✕ Clear Filters
            </button>
          </div>
        ) : (
          <div className="card-grid">
            {filteredOpportunities.map((opp) => (
              <VolunteerCard key={opp.id} opportunity={opp} onLog={onLog} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

export default VolunteerPage;
