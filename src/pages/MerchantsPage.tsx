import React from 'react';
import type { Merchant } from '../types';
import { useLang } from '../i18n/LanguageContext';
import MerchantCard from '../components/MerchantCard';

interface MerchantsPageProps {
  merchants: Merchant[];
  balance: number;
  onRedeem: (merchantId: string, offerId: string) => void;
}

const MerchantsPage: React.FC<MerchantsPageProps> = ({ merchants, balance, onRedeem }) => {
  const { t } = useLang();

  return (
    <main className="page-wrapper">
      <div className="page-hero page-hero--merchants">
        <h1 className="page-title">{t('merchants_page_title')}</h1>
        <p className="page-subtitle">{t('merchants_page_subtitle')}</p>
        <div className="balance-banner" aria-live="polite">
          {t('merchants_balance_banner')}{' '}
          <strong>₳{balance} {t('merchants_balance_unit')}</strong>
        </div>
      </div>

      <section className="container" id="merchants">
        <div className="card-grid">
          {merchants.map((merchant) => (
            <MerchantCard
              key={merchant.id}
              merchant={merchant}
              balance={balance}
              onRedeem={onRedeem}
            />
          ))}
        </div>
      </section>
    </main>
  );
};

export default MerchantsPage;
