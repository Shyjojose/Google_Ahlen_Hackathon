import React, { useState } from 'react';
import type { Merchant, MerchantOffer } from '../types';

interface MerchantCardProps {
  merchant: Merchant;
  balance: number;
  onRedeem: (merchantId: string, offerId: string) => void;
}

const TIER_STYLES: Record<Merchant['tier'], { color: string; glow: string }> = {
  Bronze: { color: '#cd7f32', glow: 'rgba(205,127,50,0.2)' },
  Silver: { color: '#a8a9ad', glow: 'rgba(168,169,173,0.2)' },
  Gold: { color: '#ffd700', glow: 'rgba(255,215,0,0.25)' },
  Platinum: { color: '#e5e4e2', glow: 'rgba(229,228,226,0.3)' },
};

const MerchantCard: React.FC<MerchantCardProps> = ({ merchant, balance, onRedeem }) => {
  const [redeeming, setRedeeming] = useState<string | null>(null);
  const tier = TIER_STYLES[merchant.tier];

  const handleRedeem = async (offer: MerchantOffer) => {
    if (!offer.available || balance < offer.cost || redeeming) return;
    setRedeeming(offer.id);
    await new Promise((r) => setTimeout(r, 700));
    onRedeem(merchant.id, offer.id);
    setRedeeming(null);
  };

  return (
    <article
      className="merchant-card"
      style={
        {
          '--tier-color': tier.color,
          '--tier-glow': tier.glow,
        } as React.CSSProperties
      }
      id={`merchant-${merchant.id}`}
    >
      <div className="merchant-card__tier-ribbon">{merchant.tier}</div>
      <div className="merchant-card__header">
        <span className="merchant-card__icon">{merchant.icon}</span>
        <div className="merchant-card__info">
          <h3 className="merchant-card__name">{merchant.name}</h3>
          <p className="merchant-card__address">📍 {merchant.address}</p>
        </div>
      </div>
      <p className="merchant-card__desc">{merchant.description}</p>

      <div className="merchant-card__funding">
        <div className="funding-badge">
          <span className="funding-badge__icon">💰</span>
          <div>
            <span className="funding-badge__label">Merchant Fund</span>
            <span className="funding-badge__value">₳{merchant.fundingSupport}</span>
          </div>
        </div>
        <div className="funding-badge">
          <span className="funding-badge__icon">🎫</span>
          <div>
            <span className="funding-badge__label">Credits Available</span>
            <span className="funding-badge__value">₳{merchant.redeemableCredits}</span>
          </div>
        </div>
      </div>

      <div className="merchant-card__offers">
        <h4 className="merchant-card__offers-title">🎁 Redeem Offers</h4>
        {merchant.offers.map((offer) => {
          const canAfford = balance >= offer.cost;
          const isLoading = redeeming === offer.id;
          return (
            <div
              key={offer.id}
              className={`offer-row ${!offer.available ? 'offer-row--redeemed' : ''} ${!canAfford && offer.available ? 'offer-row--unaffordable' : ''}`}
              id={`offer-${offer.id}`}
            >
              <div className="offer-row__info">
                <p className="offer-row__title">{offer.title}</p>
                <p className="offer-row__desc">{offer.description}</p>
                <div className="offer-row__value-row">
                  <span className="offer-row__original">{offer.originalValue} value</span>
                  {!canAfford && offer.available && (
                    <span className="offer-row__insufficient">
                      Need ₳{offer.cost - balance} more
                    </span>
                  )}
                </div>
              </div>
              <button
                className={`offer-btn ${!offer.available ? 'offer-btn--redeemed' : ''} ${isLoading ? 'offer-btn--loading' : ''}`}
                onClick={() => handleRedeem(offer)}
                disabled={!offer.available || !canAfford || !!redeeming}
                id={`redeem-btn-${offer.id}`}
                aria-label={
                  !offer.available
                    ? 'Already redeemed'
                    : `Redeem ${offer.title} for ₳${offer.cost}`
                }
              >
                {isLoading ? (
                  <span className="btn__spinner btn__spinner--sm" />
                ) : !offer.available ? (
                  '✓ Used'
                ) : (
                  <>
                    <span className="offer-btn__cost">₳{offer.cost}</span>
                    <span className="offer-btn__label">Redeem</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </article>
  );
};

export default MerchantCard;
