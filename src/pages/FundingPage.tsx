import React from 'react';
import type { Merchant } from '../types';
import { useLang } from '../i18n/LanguageContext';
import FundingSection from '../components/FundingSection';

interface FundingPageProps {
  merchants: Merchant[];
}

const FundingPage: React.FC<FundingPageProps> = ({ merchants }) => {
  const { t } = useLang();

  return (
    <main className="page-wrapper">
      <div className="page-hero page-hero--funding">
        <h1 className="page-title">{t('funding_page_title')}</h1>
        <p className="page-subtitle">{t('funding_page_subtitle')}</p>
      </div>

      <div className="container" id="funding">
        <FundingSection merchants={merchants} />
      </div>
    </main>
  );
};

export default FundingPage;
