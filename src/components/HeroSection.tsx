import React, { useEffect, useRef } from 'react';

const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      el.style.setProperty('--mx', `${x}%`);
      el.style.setProperty('--my', `${y}%`);
    };
    el.addEventListener('mousemove', onMove);
    return () => el.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section className="hero" ref={heroRef} id="hero">
      <div className="hero__orb hero__orb--1" />
      <div className="hero__orb hero__orb--2" />
      <div className="hero__orb hero__orb--3" />
      <div className="hero__content">
        <div className="hero__badge">
          <span className="hero__badge-dot" />
          Ahlen, Nordrhein-Westfalen · Civic Innovation 2026
        </div>
        <h1 className="hero__title">
          Turn Your Time Into{' '}
          <span className="hero__title-highlight">Local Power</span>
        </h1>
        <p className="hero__subtitle">
          Ahlen faces budget cuts, understaffed schools, and struggling local shops.{' '}
          <strong>AhlenTaler</strong> transforms student volunteer hours into spending power
          — keeping value in the community, not in cash.
        </p>
        <div className="hero__cta-group">
          <a href="#volunteer" className="btn btn--primary btn--large">
            <span>🌟</span> Start Volunteering
          </a>
          <a href="#merchants" className="btn btn--ghost btn--large">
            <span>🏪</span> See Merchants
          </a>
        </div>
        <div className="hero__stats-row">
          <div className="hero__stat">
            <span className="hero__stat-value">10</span>
            <span className="hero__stat-label">ATaler per hour</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-value">6</span>
            <span className="hero__stat-label">Local merchants</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-value">€0</span>
            <span className="hero__stat-label">Cash needed</span>
          </div>
        </div>
      </div>
      <div className="hero__coin-visual" aria-hidden="true">
        <div className="coin coin--spin">
          <div className="coin__face coin__face--front">
            <span className="coin__symbol">₳</span>
            <span className="coin__label">AhlenTaler</span>
          </div>
          <div className="coin__face coin__face--back">
            <span className="coin__city">AHLEN</span>
            <span className="coin__year">2026</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
