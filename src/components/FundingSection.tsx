import React from 'react';
import type { Merchant } from '../types';

interface FundingSectionProps {
  merchants: Merchant[];
}

const FundingSection: React.FC<FundingSectionProps> = ({ merchants }) => {
  const totalFund = merchants.reduce((s, m) => s + m.fundingSupport, 0);
  const totalCredits = merchants.reduce((s, m) => s + m.redeemableCredits, 0);

  const TIER_ORDER = ['Platinum', 'Gold', 'Silver', 'Bronze'] as const;
  const sorted = [...merchants].sort(
    (a, b) => TIER_ORDER.indexOf(a.tier) - TIER_ORDER.indexOf(b.tier)
  );

  const TIER_ICON: Record<string, string> = {
    Platinum: '💎',
    Gold: '🥇',
    Silver: '🥈',
    Bronze: '🥉',
  };

  return (
    <section className="funding-section" id="funding">
      <div className="section-header">
        <h2 className="section-title">Business Funding Model</h2>
        <p className="section-subtitle">
          Local merchants co-finance the reward program, keeping AhlenTaler sustainable
        </p>
      </div>

      <div className="funding-overview">
        <div className="funding-overview__card funding-overview__card--main">
          <span className="funding-overview__icon">🏦</span>
          <div>
            <p className="funding-overview__label">Total Merchant Fund</p>
            <p className="funding-overview__value">₳{totalFund.toLocaleString('de-DE')}</p>
            <p className="funding-overview__sub">
              Pledged by {merchants.length} participating businesses
            </p>
          </div>
        </div>
        <div className="funding-overview__card">
          <span className="funding-overview__icon">🎫</span>
          <div>
            <p className="funding-overview__label">Credits in Circulation</p>
            <p className="funding-overview__value">₳{totalCredits.toLocaleString('de-DE')}</p>
            <p className="funding-overview__sub">Available for student redemption</p>
          </div>
        </div>
        <div className="funding-overview__card">
          <span className="funding-overview__icon">📊</span>
          <div>
            <p className="funding-overview__label">How It Works</p>
            <p className="funding-overview__value--small">
              Merchants pledge AhlenTalers into a shared pool. When students redeem, merchants
              co-finance the reward, making offers sustainable without direct cash transfer.
            </p>
          </div>
        </div>
      </div>

      <div className="sponsor-table">
        <h3 className="sponsor-table__title">Sponsor Leaderboard</h3>
        <div className="sponsor-table__list">
          {sorted.map((m, i) => (
            <div key={m.id} className="sponsor-row" id={`sponsor-${m.id}`}>
              <span className="sponsor-row__rank">#{i + 1}</span>
              <span className="sponsor-row__icon">{m.icon}</span>
              <div className="sponsor-row__info">
                <p className="sponsor-row__name">{m.name}</p>
                <p className="sponsor-row__address">{m.address}</p>
              </div>
              <div className="sponsor-row__tier">
                <span>{TIER_ICON[m.tier]}</span>
                <span className={`tier-badge tier-badge--${m.tier.toLowerCase()}`}>
                  {m.tier}
                </span>
              </div>
              <div className="sponsor-row__fund">
                <span className="sponsor-row__fund-value">₳{m.fundingSupport}</span>
                <span className="sponsor-row__fund-label">pledged</span>
              </div>
              <div className="sponsor-row__bar-wrap">
                <div
                  className="sponsor-row__bar"
                  style={{ width: `${(m.fundingSupport / totalFund) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="funding-cta">
        <div className="funding-cta__text">
          <h3>Are you a local business?</h3>
          <p>
            Join the AhlenTaler merchant network and invest in your community. Sponsoring
            volunteers builds loyalty, drives foot traffic, and strengthens Ahlen's economy.
          </p>
        </div>
        <button className="btn btn--primary btn--large" id="merchant-signup-btn">
          🏪 Join as Merchant
        </button>
      </div>
    </section>
  );
};

export default FundingSection;
