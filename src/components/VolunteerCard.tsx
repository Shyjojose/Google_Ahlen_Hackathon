import React, { useState } from 'react';
import type { VolunteerOpportunity } from '../types';
import { useLang } from '../i18n/LanguageContext';

interface VolunteerCardProps {
  opportunity: VolunteerOpportunity;
  onLog: (id: string) => void;
}

const CATEGORY_COLORS: Record<VolunteerOpportunity['category'], string> = {
  social: '#ec4899',
  education: '#3b82f6',
  environment: '#22c55e',
  health: '#f59e0b',
  culture: '#a855f7',
};

const CATEGORY_LABELS: Record<VolunteerOpportunity['category'], string> = {
  social: 'Social',
  education: 'Education',
  environment: 'Environment',
  health: 'Health & Sports',
  culture: 'Culture',
};

const VolunteerCard: React.FC<VolunteerCardProps> = ({ opportunity, onLog }) => {
  const [logging, setLogging] = useState(false);
  const { t } = useLang();
  const color = CATEGORY_COLORS[opportunity.category];

  const handleLog = async () => {
    if (opportunity.logged || opportunity.status === 'pending' || logging) return;
    setLogging(true);
    await new Promise((r) => setTimeout(r, 600));
    onLog(opportunity.id);
    setLogging(false);
  };

  return (
    <article
      className={`volunteer-card ${opportunity.logged ? 'volunteer-card--logged' : ''}`}
      style={{ '--card-accent': color } as React.CSSProperties}
      id={`volunteer-${opportunity.id}`}
    >
      <div className="volunteer-card__header">
        <span className="volunteer-card__icon">{opportunity.icon}</span>
        <span
          className="volunteer-card__category"
          style={{ color, borderColor: color }}
        >
          {CATEGORY_LABELS[opportunity.category]}
        </span>
        {(opportunity.logged || opportunity.status === 'approved') && (
          <span className="volunteer-card__logged-badge">✓ {t('vc_approved_btn')}</span>
        )}
        {opportunity.status === 'pending' && (
          <span className="volunteer-card__logged-badge volunteer-card__logged-badge--pending">
            ⏳ {t('vc_pending_btn')}
          </span>
        )}
      </div>

      <h3 className="volunteer-card__title">{opportunity.title}</h3>
      <p className="volunteer-card__org">🏢 {opportunity.organization}</p>
      <p className="volunteer-card__desc">{opportunity.description}</p>

      <div className="volunteer-card__meta">
        <span className="volunteer-card__meta-item">
          📅 {new Date(opportunity.date).toLocaleDateString('de-DE', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
          })}
        </span>
        <span className="volunteer-card__meta-item">
          ⏱ {opportunity.duration}h
        </span>
        <span className="volunteer-card__meta-item">
          👥 {opportunity.spotsLeft} spots left
        </span>
      </div>

      <div className="volunteer-card__footer">
        <div className="volunteer-card__reward">
          <span className="volunteer-card__reward-icon">₳</span>
          <span className="volunteer-card__reward-amount">{opportunity.reward}</span>
          <span className="volunteer-card__reward-label">AhlenTaler</span>
        </div>
        <button
          className={`btn ${
            opportunity.logged || opportunity.status === 'approved'
              ? 'btn--success'
              : opportunity.status === 'pending'
              ? 'btn--pending'
              : 'btn--primary'
          } ${logging ? 'btn--loading' : ''}`}
          onClick={handleLog}
          disabled={opportunity.logged || opportunity.status === 'pending' || logging}
          id={`log-btn-${opportunity.id}`}
          aria-label={
            opportunity.logged || opportunity.status === 'approved'
              ? 'Already approved'
              : opportunity.status === 'pending'
              ? 'Pending approval'
              : `Apply for ${opportunity.title}`
          }
        >
          {logging ? (
            <span className="btn__spinner" />
          ) : opportunity.logged || opportunity.status === 'approved' ? (
            t('vc_approved_btn')
          ) : opportunity.status === 'pending' ? (
            t('vc_pending_btn')
          ) : (
            t('vc_apply_btn')
          )}
        </button>
      </div>
    </article>
  );
};

export default VolunteerCard;
