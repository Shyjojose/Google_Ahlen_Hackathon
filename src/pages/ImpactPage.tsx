import React from 'react';
import type { CommunityStats } from '../types';
import { useLang } from '../i18n/LanguageContext';
import ImpactSection from '../components/ImpactSection';

interface ImpactPageProps {
  stats: CommunityStats;
}

const ImpactPage: React.FC<ImpactPageProps> = ({ stats }) => {
  const { t } = useLang();

  return (
    <main className="page-wrapper">
      <div className="page-hero page-hero--impact">
        <h1 className="page-title">{t('impact_page_title')}</h1>
        <p className="page-subtitle">{t('impact_page_subtitle')}</p>
      </div>

      <div className="container" id="impact">
        <ImpactSection stats={stats} />
      </div>
    </main>
  );
};

export default ImpactPage;
