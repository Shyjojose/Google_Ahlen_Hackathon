import React from 'react';
import type { StudentProfile } from '../types';

interface ProfileCardProps {
  profile: StudentProfile;
}

const LEVEL_COLORS: Record<StudentProfile['level'], string> = {
  Newcomer: '#6b7280',
  Helper: '#3b82f6',
  Champion: '#8b5cf6',
  Hero: '#f59e0b',
  Legend: '#ef4444',
};

const LEVEL_THRESHOLDS: Record<StudentProfile['level'], number> = {
  Newcomer: 0,
  Helper: 20,
  Champion: 100,
  Hero: 300,
  Legend: 1000,
};

function getLevelProgress(profile: StudentProfile): number {
  const levels = Object.keys(LEVEL_THRESHOLDS) as StudentProfile['level'][];
  const idx = levels.indexOf(profile.level);
  const next = levels[idx + 1];
  if (!next) return 100;
  const curr = LEVEL_THRESHOLDS[profile.level];
  const max = LEVEL_THRESHOLDS[next];
  return Math.min(100, Math.round(((profile.volunteerHours - curr) / (max - curr)) * 100));
}

const ProfileCard: React.FC<ProfileCardProps> = ({ profile }) => {
  const levelColor = LEVEL_COLORS[profile.level];
  const progress = getLevelProgress(profile);

  return (
    <section className="profile-section" id="profile">
      <div className="section-header">
        <h2 className="section-title">My Profile</h2>
        <p className="section-subtitle">Your volunteer journey and AhlenTaler wallet</p>
      </div>
      <div className="profile-card">
        <div className="profile-card__glow" />
        <div className="profile-card__top">
          <div className="profile-avatar">
            <span className="profile-avatar__initials">{profile.avatarInitials}</span>
            <span
              className="profile-avatar__badge"
              style={{ background: levelColor }}
            >
              {profile.level}
            </span>
          </div>
          <div className="profile-info">
            <h3 className="profile-name">{profile.name}</h3>
            <p className="profile-role">{profile.role}</p>
            <p className="profile-joined">
              Member since{' '}
              {new Date(profile.joinedDate).toLocaleDateString('de-DE', {
                month: 'long',
                year: 'numeric',
              })}
            </p>
          </div>
          <div className="wallet-badge">
            <div className="wallet-badge__icon">₳</div>
            <div className="wallet-badge__data">
              <span className="wallet-badge__balance">{profile.ahlenTalerBalance}</span>
              <span className="wallet-badge__label">AhlenTaler</span>
            </div>
          </div>
        </div>

        <div className="profile-card__metrics">
          <div className="metric-box">
            <span className="metric-box__value">{profile.volunteerHours}h</span>
            <span className="metric-box__label">Hours Volunteered</span>
          </div>
          <div className="metric-box">
            <span className="metric-box__value metric-box__value--gold">
              ₳{profile.totalEarned}
            </span>
            <span className="metric-box__label">Total Earned</span>
          </div>
          <div className="metric-box">
            <span className="metric-box__value metric-box__value--spent">
              ₳{profile.totalRedeemed}
            </span>
            <span className="metric-box__label">Total Spent</span>
          </div>
          <div className="metric-box">
            <span className="metric-box__value">{profile.volunteerHistory.length}</span>
            <span className="metric-box__label">Activities</span>
          </div>
        </div>

        <div className="level-progress">
          <div className="level-progress__header">
            <span>
              Level:{' '}
              <strong style={{ color: levelColor }}>{profile.level}</strong>
            </span>
            <span>{progress}% to next level</span>
          </div>
          <div className="level-progress__track">
            <div
              className="level-progress__fill"
              style={{ width: `${progress}%`, background: levelColor }}
            />
          </div>
        </div>

        {profile.volunteerHistory.length > 0 && (
          <div className="volunteer-history">
            <h4 className="volunteer-history__title">Recent Activity</h4>
            <div className="volunteer-history__list">
              {profile.volunteerHistory.slice(0, 5).map((entry) => (
                <div key={entry.id} className="history-entry">
                  <div className="history-entry__left">
                    <span className="history-entry__icon">✅</span>
                    <div>
                      <p className="history-entry__title">{entry.opportunityTitle}</p>
                      <p className="history-entry__date">
                        {new Date(entry.date).toLocaleDateString('de-DE')} · {entry.hours}h
                      </p>
                    </div>
                  </div>
                  <span className="history-entry__earned">+₳{entry.earned}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProfileCard;
