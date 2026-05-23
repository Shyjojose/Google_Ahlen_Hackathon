import React from 'react';
import type { CommunityStats } from '../types';

interface ImpactSectionProps {
  stats: CommunityStats;
}

const ImpactSection: React.FC<ImpactSectionProps> = ({ stats }) => {
  const scorePercent = stats.communityScore;

  return (
    <section className="impact-section" id="impact">
      <div className="section-header">
        <h2 className="section-title">Community Impact</h2>
        <p className="section-subtitle">
          See how volunteer time translates into real community benefits
        </p>
      </div>

      <div className="impact-grid">
        {/* Community Score */}
        <div className="impact-card impact-card--score">
          <div className="score-ring-wrap">
            <svg className="score-ring" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" className="score-ring__track" />
              <circle
                cx="50"
                cy="50"
                r="42"
                className="score-ring__fill"
                strokeDasharray={`${scorePercent * 2.638} ${263.8 - scorePercent * 2.638}`}
                strokeDashoffset="66"
              />
            </svg>
            <div className="score-ring__center">
              <span className="score-ring__value">{stats.communityScore}</span>
              <span className="score-ring__label">Score</span>
            </div>
          </div>
          <h3 className="impact-card__title">Community Score</h3>
          <p className="impact-card__desc">
            Measures volunteer engagement and local spending power combined.
          </p>
        </div>

        {/* Benefit cards */}
        <div className="impact-benefits">
          <div className="benefit-item">
            <span className="benefit-item__icon">🏫</span>
            <div>
              <h4>Schools Supported</h4>
              <p>
                {Math.floor(stats.totalVolunteerHours / 10)} tutoring and coaching sessions
                delivered this month through volunteer power.
              </p>
            </div>
          </div>
          <div className="benefit-item">
            <span className="benefit-item__icon">👴</span>
            <div>
              <h4>Seniors Reached</h4>
              <p>
                {Math.floor(stats.totalVolunteerHours / 8)} companionship visits at local
                care homes, reducing isolation.
              </p>
            </div>
          </div>
          <div className="benefit-item">
            <span className="benefit-item__icon">🌿</span>
            <div>
              <h4>Kg of Waste Removed</h4>
              <p>
                {stats.totalVolunteerHours * 3} kg of litter collected from parks and
                waterways.
              </p>
            </div>
          </div>
          <div className="benefit-item">
            <span className="benefit-item__icon">🏪</span>
            <div>
              <h4>Local Shops Strengthened</h4>
              <p>
                €{stats.localEconomicImpact.toLocaleString('de-DE')} routed to{' '}
                {stats.localBusinessesParticipating} independent Ahlen businesses — not
                big chains.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="why-cards">
        <h3 className="why-cards__title">Why AhlenTaler Works</h3>
        <div className="why-cards__grid">
          {[
            {
              icon: '🔄',
              title: 'Circular Economy',
              text: 'Points earned locally stay local. No cash leaves the community ecosystem.',
            },
            {
              icon: '📉',
              title: 'Budget Relief',
              text: 'Volunteer hours replace cash subsidies, easing pressure on Ahlen\'s strained municipal budget.',
            },
            {
              icon: '💼',
              title: 'SME Resilience',
              text: 'Family-owned businesses gain loyal customers and funding from the merchant pool.',
            },
            {
              icon: '🤝',
              title: 'Civic Pride',
              text: 'Transparent metrics make every hour count. Students see their real social impact.',
            },
          ].map((card) => (
            <div key={card.title} className="why-card">
              <span className="why-card__icon">{card.icon}</span>
              <h4 className="why-card__title">{card.title}</h4>
              <p className="why-card__text">{card.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;
