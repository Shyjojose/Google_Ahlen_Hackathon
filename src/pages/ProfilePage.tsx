import React from 'react';
import { Navigate } from 'react-router-dom';
import type { StudentProfile } from '../types';
import { useAuth } from '../auth/AuthContext';
import { useLang } from '../i18n/LanguageContext';
import type { TranslationKey } from '../i18n/translations';

interface ProfilePageProps {
  profile: StudentProfile;
}

const LEVEL_COLORS: Record<string, string> = {
  Newcomer: '#64748b',
  Helper: '#22c55e',
  Champion: '#3b82f6',
  Hero: '#a855f7',
  Legend: '#f59e0b',
};

const LEVEL_EMOJI: Record<string, string> = {
  Newcomer: '🌱',
  Helper: '⭐',
  Champion: '🏅',
  Hero: '🦸',
  Legend: '👑',
};

const ProfilePage: React.FC<ProfilePageProps> = ({ profile }) => {
  const { isAuthenticated } = useAuth();
  const { t } = useLang();

  if (!isAuthenticated) {
    return <Navigate to="/volunteer" replace />;
  }

  const levelColor = LEVEL_COLORS[profile.level] ?? '#64748b';
  const levelEmoji = LEVEL_EMOJI[profile.level] ?? '🌱';

  const statCards = [
    { label: t('profile_hours'), value: profile.volunteerHours, unit: 'h', icon: '⏱' },
    { label: t('profile_balance'), value: `₳${profile.ahlenTalerBalance}`, unit: '', icon: '₳' },
    { label: t('profile_earned'), value: `₳${profile.totalEarned}`, unit: '', icon: '💰' },
    { label: t('profile_redeemed'), value: `₳${profile.totalRedeemed}`, unit: '', icon: '🛍️' },
  ];

  return (
    <main className="page-wrapper" id="profile-page">
      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-header__inner container">
          <div
            className="profile-avatar"
            style={{ '--avatar-color': levelColor } as React.CSSProperties}
            aria-label={`Avatar for ${profile.name}`}
          >
            {profile.avatarInitials}
          </div>

          <div className="profile-info">
            <h1 className="profile-name">{profile.name}</h1>
            <p className="profile-role">{profile.role}</p>
            <div className="profile-badges">
              <span
                className="level-badge"
                style={{ '--level-color': levelColor } as React.CSSProperties}
              >
                {levelEmoji} {t('profile_level')}: {profile.level}
              </span>
              <span className="profile-joined">
                {t('profile_joined')}: {new Date(profile.joinedDate).toLocaleDateString('de-DE', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="container">
        <div className="profile-stats-grid">
          {statCards.map((card) => (
            <div key={card.label} className="profile-stat-card">
              <span className="profile-stat-card__icon">{card.icon}</span>
              <span className="profile-stat-card__value">
                {card.value}{card.unit}
              </span>
              <span className="profile-stat-card__label">{card.label}</span>
            </div>
          ))}
        </div>

        {/* Completed Tasks */}
        <section className="profile-section" id="completed-tasks">
          <h2 className="profile-section__title">{t('profile_tasks_title')}</h2>
          {profile.volunteerHistory.length === 0 ? (
            <p className="profile-empty">{t('profile_tasks_empty')}</p>
          ) : (
            <div className="task-list">
              {profile.volunteerHistory.map((entry) => (
                <div key={entry.id} className="task-item" id={`task-${entry.id}`}>
                  <div className="task-item__icon">✅</div>
                  <div className="task-item__info">
                    <p className="task-item__title">{entry.opportunityTitle}</p>
                    <p className="task-item__meta">
                      📅 {new Date(entry.date).toLocaleDateString('de-DE', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                      {' · '}
                      ⏱ {entry.hours}h
                    </p>
                  </div>
                  <div className="task-item__reward">
                    <span className="task-item__reward-value">+₳{entry.earned}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Communities */}
        <section className="profile-section" id="communities">
          <h2 className="profile-section__title">{t('profile_communities_title')}</h2>
          <div className="communities-grid">
            {profile.communities.map((community) => (
              <div key={community.id} className="community-card" id={`community-${community.id}`}>
                <div className="community-card__icon">{community.icon}</div>
                <div className="community-card__body">
                  <h3 className="community-card__name">
                    {t(community.nameKey as TranslationKey)}
                  </h3>
                  <p className="community-card__desc">
                    {t(community.descKey as TranslationKey)}
                  </p>
                  <div className="community-card__footer">
                    <span className="community-card__since">
                      {t('profile_communities_member_since')}:{' '}
                      {new Date(community.joinedDate).toLocaleDateString('de-DE', {
                        year: 'numeric',
                        month: 'short',
                      })}
                    </span>
                    {community.active && (
                      <span className="community-card__active-badge">
                        ● {t('profile_communities_active')}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Redeemed Coupons */}
        <section className="profile-section" id="redeemed-coupons">
          <h2 className="profile-section__title">🎟 My Coupons</h2>

          {profile.redeemedCoupons.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: '40px 24px',
                background: 'var(--bg-card)',
                borderRadius: '16px',
                border: '1px dashed var(--border)',
              }}
            >
              <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: '12px' }}>🎟</span>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                Redeem offers at local merchants to see your coupons here.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '4px' }}>
              {profile.redeemedCoupons.map((coupon) => (
                <div
                  key={coupon.id}
                  id={`coupon-${coupon.id}`}
                  style={{
                    display: 'flex',
                    background: 'var(--bg-card)',
                    borderRadius: '16px',
                    border: '1px solid var(--border)',
                    overflow: 'hidden',
                    boxShadow: 'var(--shadow-card)',
                    transition: 'transform 0.15s, box-shadow 0.15s',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)';
                    (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 24px rgba(0,0,0,0.25)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.transform = 'none';
                    (e.currentTarget as HTMLDivElement).style.boxShadow = 'var(--shadow-card)';
                  }}
                >
                  {/* Left gold accent stripe */}
                  <div
                    style={{
                      width: '8px',
                      flexShrink: 0,
                      background: 'linear-gradient(180deg, var(--color-gold), #a06a00)',
                    }}
                  />

                  {/* Merchant icon block */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '20px',
                      fontSize: '2.4rem',
                      background: 'var(--bg-surface)',
                      borderRight: '1px dashed var(--border)',
                      minWidth: '80px',
                    }}
                  >
                    {coupon.merchantIcon}
                  </div>

                  {/* Main body */}
                  <div
                    style={{
                      flex: 1,
                      padding: '16px 20px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '6px',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        justifyContent: 'space-between',
                        gap: '8px',
                      }}
                    >
                      <div>
                        <p
                          style={{
                            fontWeight: 700,
                            fontSize: '1rem',
                            color: 'var(--text-primary)',
                            lineHeight: 1.3,
                          }}
                        >
                          {coupon.offerTitle}
                        </p>
                        <p
                          style={{
                            fontSize: '0.82rem',
                            color: 'var(--text-secondary)',
                            marginTop: '2px',
                          }}
                        >
                          🏪 {coupon.merchantName}
                        </p>
                      </div>
                      <span
                        style={{
                          flexShrink: 0,
                          background: 'rgba(245,166,35,0.14)',
                          color: 'var(--color-gold-2, #d4a017)',
                          border: '1px solid rgba(245,166,35,0.3)',
                          borderRadius: '50px',
                          padding: '3px 10px',
                          fontSize: '0.8rem',
                          fontWeight: 700,
                        }}
                      >
                        −₳{coupon.cost}
                      </span>
                    </div>

                    {/* Coupon code */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        marginTop: '6px',
                        padding: '8px 12px',
                        background: 'var(--bg-surface)',
                        borderRadius: '8px',
                        border: '1px dashed var(--border)',
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.72rem',
                          color: 'var(--text-muted)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px',
                        }}
                      >
                        Code
                      </span>
                      <code
                        style={{
                          fontFamily: 'monospace',
                          fontSize: '0.9rem',
                          fontWeight: 700,
                          color: 'var(--color-gold-2, #d4a017)',
                          letterSpacing: '1.5px',
                        }}
                      >
                        {coupon.couponCode}
                      </code>
                    </div>

                    {/* Dates */}
                    <div
                      style={{
                        display: 'flex',
                        gap: '16px',
                        marginTop: '4px',
                        flexWrap: 'wrap',
                      }}
                    >
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        📅 Redeemed:{' '}
                        <strong style={{ color: 'var(--text-secondary)' }}>
                          {new Date(coupon.redeemedDate).toLocaleDateString('de-DE', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </strong>
                      </span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        ⏳ Expires:{' '}
                        <strong style={{ color: 'var(--text-secondary)' }}>
                          {new Date(coupon.expiryDate).toLocaleDateString('de-DE', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </strong>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default ProfilePage;
