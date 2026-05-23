import React, { useEffect, useRef } from 'react';
import type { CommunityStats } from '../types';

interface StatsBarProps {
  stats: CommunityStats;
}

function useCountUp(target: number, duration = 1200) {
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const start = prev.current;
    const diff = target - start;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = Math.min(now - startTime, duration);
      const progress = elapsed / duration;
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + diff * ease);
      el.textContent = current.toLocaleString('de-DE');
      if (elapsed < duration) requestAnimationFrame(tick);
      else prev.current = target;
    };

    requestAnimationFrame(tick);
  }, [target, duration]);

  return ref;
}

const StatsBar: React.FC<StatsBarProps> = ({ stats }) => {
  const hoursRef = useCountUp(stats.totalVolunteerHours);
  const issuedRef = useCountUp(stats.totalAhlenTalersIssued);
  const redeemedRef = useCountUp(stats.totalAhlenTalersRedeemed);
  const impactRef = useCountUp(stats.localEconomicImpact);

  return (
    <section className="stats-bar" id="stats">
      <div className="stats-bar__inner">
        <div className="stats-bar__item">
          <span className="stats-bar__icon">⏱️</span>
          <div className="stats-bar__data">
            <span className="stats-bar__value" ref={hoursRef}>
              {stats.totalVolunteerHours.toLocaleString('de-DE')}
            </span>
            <span className="stats-bar__label">Volunteer Hours</span>
          </div>
        </div>
        <div className="stats-bar__divider" />
        <div className="stats-bar__item">
          <span className="stats-bar__icon">₳</span>
          <div className="stats-bar__data">
            <span className="stats-bar__value" ref={issuedRef}>
              {stats.totalAhlenTalersIssued.toLocaleString('de-DE')}
            </span>
            <span className="stats-bar__label">ATalers Issued</span>
          </div>
        </div>
        <div className="stats-bar__divider" />
        <div className="stats-bar__item">
          <span className="stats-bar__icon">🛍️</span>
          <div className="stats-bar__data">
            <span className="stats-bar__value" ref={redeemedRef}>
              {stats.totalAhlenTalersRedeemed.toLocaleString('de-DE')}
            </span>
            <span className="stats-bar__label">ATalers Redeemed</span>
          </div>
        </div>
        <div className="stats-bar__divider" />
        <div className="stats-bar__item">
          <span className="stats-bar__icon">💶</span>
          <div className="stats-bar__data">
            <span className="stats-bar__value">
              €<span ref={impactRef}>{stats.localEconomicImpact.toLocaleString('de-DE')}</span>
            </span>
            <span className="stats-bar__label">Local Economic Impact</span>
          </div>
        </div>
        <div className="stats-bar__divider" />
        <div className="stats-bar__item">
          <span className="stats-bar__icon">📈</span>
          <div className="stats-bar__data">
            <span className="stats-bar__value stats-bar__value--growth">
              +{stats.weeklyGrowth}%
            </span>
            <span className="stats-bar__label">Weekly Growth</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsBar;
