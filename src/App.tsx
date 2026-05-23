import React, { useReducer, useCallback } from 'react';
import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import {
  initialProfile,
  volunteerOpportunities,
  merchants as initialMerchants,
  initialStats,
  TALER_PER_HOUR,
  LOCAL_MULTIPLIER,
} from './api/mockApi';
import type { AppState, AppAction, RedeemedCoupon } from './types';

import { LanguageProvider, useLang } from './i18n/LanguageContext';
import { AuthProvider, useAuth } from './auth/AuthContext';

import HeroSection from './components/HeroSection';
import StatsBar from './components/StatsBar';
import Toast from './components/Toast';

import VolunteerPage from './pages/VolunteerPage';
import HostPage from './pages/HostPage';
import MerchantsPage from './pages/MerchantsPage';
import ImpactPage from './pages/ImpactPage';
import FundingPage from './pages/FundingPage';
import ProfilePage from './pages/ProfilePage';

// ─── Reducer ──────────────────────────────────────────────────────────────────
const initialState: AppState = {
  profile: initialProfile,
  opportunities: volunteerOpportunities,
  merchants: initialMerchants,
  stats: initialStats,
  toast: null,
};

function reducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'APPLY_VOLUNTEER': {
      const opp = state.opportunities.find((o) => o.id === action.opportunityId);
      if (!opp || opp.status === 'pending' || opp.status === 'approved') return state;

      const updatedOpps = state.opportunities.map((o) =>
        o.id === action.opportunityId ? { ...o, status: 'pending' as const } : o
      );

      return {
        ...state,
        opportunities: updatedOpps,
        toast: {
          message: `✉️ Application submitted for "${opp.title}"! Status: Pending approval.`,
          type: 'info',
        },
      };
    }

    case 'APPROVE_VOLUNTEER': {
      const opp = state.opportunities.find((o) => o.id === action.opportunityId);
      if (!opp || opp.status === 'approved') return state;

      const earned = opp.duration * TALER_PER_HOUR;
      const today = new Date().toISOString().split('T')[0];

      const updatedProfile = {
        ...state.profile,
        volunteerHours: state.profile.volunteerHours + opp.duration,
        ahlenTalerBalance: state.profile.ahlenTalerBalance + earned,
        totalEarned: state.profile.totalEarned + earned,
        volunteerHistory: [
          {
            id: `log-${Date.now()}`,
            opportunityTitle: opp.title,
            date: today,
            hours: opp.duration,
            earned,
          },
          ...state.profile.volunteerHistory,
        ],
      };

      const hours = updatedProfile.volunteerHours;
      if (hours >= 1000) updatedProfile.level = 'Legend';
      else if (hours >= 300) updatedProfile.level = 'Hero';
      else if (hours >= 100) updatedProfile.level = 'Champion';
      else if (hours >= 20) updatedProfile.level = 'Helper';
      else updatedProfile.level = 'Newcomer';

      const updatedOpps = state.opportunities.map((o) =>
        o.id === action.opportunityId ? { ...o, status: 'approved' as const, logged: true } : o
      );

      const updatedStats = {
        ...state.stats,
        totalVolunteerHours: state.stats.totalVolunteerHours + opp.duration,
        totalAhlenTalersIssued: state.stats.totalAhlenTalersIssued + earned,
        localEconomicImpact: Math.round(
          state.stats.localEconomicImpact + earned * LOCAL_MULTIPLIER
        ),
        communityScore: Math.min(
          100,
          state.stats.communityScore + Math.floor(opp.duration / 2)
        ),
      };

      return {
        ...state,
        profile: updatedProfile,
        opportunities: updatedOpps,
        stats: updatedStats,
        toast: {
          message: `🎉 Application approved! Lena earned ₳${earned} AhlenTaler!`,
          type: 'success',
        },
      };
    }

    case 'REJECT_VOLUNTEER': {
      const opp = state.opportunities.find((o) => o.id === action.opportunityId);
      if (!opp) return state;

      const updatedOpps = state.opportunities.map((o) =>
        o.id === action.opportunityId ? { ...o, status: 'idle' as const, logged: false } : o
      );

      return {
        ...state,
        opportunities: updatedOpps,
        toast: {
          message: `❌ Application for "${opp.title}" was declined.`,
          type: 'info',
        },
      };
    }

    case 'LOG_VOLUNTEER': {
      const opp = state.opportunities.find((o) => o.id === action.opportunityId);
      if (!opp || opp.logged) return state;

      const earned = opp.duration * TALER_PER_HOUR;
      const today = new Date().toISOString().split('T')[0];

      const updatedProfile = {
        ...state.profile,
        volunteerHours: state.profile.volunteerHours + opp.duration,
        ahlenTalerBalance: state.profile.ahlenTalerBalance + earned,
        totalEarned: state.profile.totalEarned + earned,
        volunteerHistory: [
          {
            id: `log-${Date.now()}`,
            opportunityTitle: opp.title,
            date: today,
            hours: opp.duration,
            earned,
          },
          ...state.profile.volunteerHistory,
        ],
      };

      const hours = updatedProfile.volunteerHours;
      if (hours >= 1000) updatedProfile.level = 'Legend';
      else if (hours >= 300) updatedProfile.level = 'Hero';
      else if (hours >= 100) updatedProfile.level = 'Champion';
      else if (hours >= 20) updatedProfile.level = 'Helper';
      else updatedProfile.level = 'Newcomer';

      const updatedOpps = state.opportunities.map((o) =>
        o.id === action.opportunityId ? { ...o, status: 'approved' as const, logged: true } : o
      );

      const updatedStats = {
        ...state.stats,
        totalVolunteerHours: state.stats.totalVolunteerHours + opp.duration,
        totalAhlenTalersIssued: state.stats.totalAhlenTalersIssued + earned,
        localEconomicImpact: Math.round(
          state.stats.localEconomicImpact + earned * LOCAL_MULTIPLIER
        ),
        communityScore: Math.min(
          100,
          state.stats.communityScore + Math.floor(opp.duration / 2)
        ),
      };

      return {
        ...state,
        profile: updatedProfile,
        opportunities: updatedOpps,
        stats: updatedStats,
        toast: {
          message: `🎉 Logged ${opp.duration}h! You earned ₳${earned} AhlenTaler!`,
          type: 'success',
        },
      };
    }

    case 'REDEEM_OFFER': {
      const merchant = state.merchants.find((m) => m.id === action.merchantId);
      if (!merchant) return state;
      const offer = merchant.offers.find((o) => o.id === action.offerId);
      if (!offer || !offer.available) return state;
      if (state.profile.ahlenTalerBalance < offer.cost) {
        return {
          ...state,
          toast: {
            message: `Not enough AhlenTaler. Need ₳${offer.cost - state.profile.ahlenTalerBalance} more.`,
            type: 'error',
          },
        };
      }

      const today = new Date().toISOString().split('T')[0];
      const expiry = new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString().split('T')[0];
      const couponCode = `AHL-${action.merchantId.slice(-4).toUpperCase()}-${Date.now().toString(36).slice(-4).toUpperCase()}`;

      const newCoupon: RedeemedCoupon = {
        id: `coupon-${Date.now()}`,
        merchantId: action.merchantId,
        merchantName: merchant.name,
        merchantIcon: merchant.icon,
        offerTitle: offer.title,
        cost: offer.cost,
        redeemedDate: today,
        expiryDate: expiry,
        couponCode,
      };

      const updatedProfile = {
        ...state.profile,
        ahlenTalerBalance: state.profile.ahlenTalerBalance - offer.cost,
        totalRedeemed: state.profile.totalRedeemed + offer.cost,
        redeemedCoupons: [newCoupon, ...state.profile.redeemedCoupons],
      };

      const updatedMerchants = state.merchants.map((m) =>
        m.id === action.merchantId
          ? {
              ...m,
              redeemableCredits: m.redeemableCredits - offer.cost,
              offers: m.offers.map((o) =>
                o.id === action.offerId ? { ...o, available: false } : o
              ),
            }
          : m
      );

      const updatedStats = {
        ...state.stats,
        totalAhlenTalersRedeemed: state.stats.totalAhlenTalersRedeemed + offer.cost,
        localEconomicImpact: Math.round(
          state.stats.localEconomicImpact + offer.cost * LOCAL_MULTIPLIER
        ),
        communityScore: Math.min(100, state.stats.communityScore + 1),
      };

      return {
        ...state,
        profile: updatedProfile,
        merchants: updatedMerchants,
        stats: updatedStats,
        toast: {
          message: `🛍️ Redeemed "${offer.title}" at ${merchant.name}! −₳${offer.cost}`,
          type: 'info',
        },
      };
    }

    case 'ADD_OPPORTUNITY':
      return {
        ...state,
        opportunities: [action.opportunity, ...state.opportunities],
        toast: {
          message: `🎉 New event "${action.opportunity.title}" has been created and published!`,
          type: 'success',
        },
      };

    case 'DELETE_OPPORTUNITY': {
      const opp = state.opportunities.find((o) => o.id === action.opportunityId);
      if (!opp) return state;
      const updatedOpps = state.opportunities.map((o) =>
        o.id === action.opportunityId ? { ...o, status: 'cancelled' as const } : o
      );
      return {
        ...state,
        opportunities: updatedOpps,
        toast: {
          message: `🚫 Event "${opp.title}" has been cancelled.`,
          type: 'info',
        },
      };
    }

    case 'DISMISS_TOAST':
      return { ...state, toast: null };

    case 'SHOW_TOAST':
      return {
        ...state,
        toast: { message: action.message, type: action.toastType },
      };

    default:
      return state;
  }
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
const Navbar: React.FC<{ balance: number }> = ({ balance }) => {
  const { lang, setLang, t } = useLang();
  const { isAuthenticated, user, signOut } = useAuth();
  const isHost = user?.role === 'host';

  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <div className="navbar__inner">
        <NavLink to="/" className="navbar__brand" aria-label="AhlenTaler Home">
          <span className="navbar__coin">₳</span>
          <span className="navbar__name">{t('nav_brand')}</span>
        </NavLink>

        <div className="navbar__links">
          {!isHost ? (
            <>
              <NavLink to="/volunteer" className={({ isActive }) => `navbar__link${isActive ? ' navbar__link--active' : ''}`}>
                {t('nav_volunteer')}
              </NavLink>
              <NavLink to="/merchants" className={({ isActive }) => `navbar__link${isActive ? ' navbar__link--active' : ''}`}>
                {t('nav_merchants')}
              </NavLink>
            </>
          ) : (
            <NavLink to="/host" className={({ isActive }) => `navbar__link${isActive ? ' navbar__link--active' : ''}`}>
              {t('nav_host_portal')}
            </NavLink>
          )}
          <NavLink to="/impact" className={({ isActive }) => `navbar__link${isActive ? ' navbar__link--active' : ''}`}>
            {t('nav_impact')}
          </NavLink>
          <NavLink to="/funding" className={({ isActive }) => `navbar__link${isActive ? ' navbar__link--active' : ''}`}>
            {t('nav_funding')}
          </NavLink>
          {isAuthenticated && !isHost && (
            <NavLink to="/profile" className={({ isActive }) => `navbar__link${isActive ? ' navbar__link--active' : ''}`}>
              {t('nav_profile')}
            </NavLink>
          )}
        </div>

        <div className="navbar__right">
          {/* Language Toggle */}
          <div className="lang-toggle" role="group" aria-label="Language selector">
            <button
              className={`lang-toggle__btn ${lang === 'en' ? 'lang-toggle__btn--active' : ''}`}
              onClick={() => setLang('en')}
              id="lang-btn-en"
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
            <span className="lang-toggle__divider">|</span>
            <button
              className={`lang-toggle__btn ${lang === 'de' ? 'lang-toggle__btn--active' : ''}`}
              onClick={() => setLang('de')}
              id="lang-btn-de"
              aria-pressed={lang === 'de'}
            >
              DE
            </button>
          </div>

          {/* Wallet */}
          {isAuthenticated && !isHost && (
            <div className="navbar__wallet" aria-label={t('nav_wallet_label')}>
              <span className="navbar__wallet-icon">₳</span>
              <span className="navbar__wallet-balance">{balance}</span>
            </div>
          )}

          {/* Sign Out */}
          {isAuthenticated && (
            <button
              className="btn btn--ghost btn--sm"
              onClick={signOut}
              id="sign-out-btn"
              aria-label={t('nav_signout')}
            >
              {t('nav_signout')}
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

// ─── AppInner (needs providers in scope) ──────────────────────────────────────
const AppInner: React.FC = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { t } = useLang();
  const { isAuthenticated, user } = useAuth();

  const handleApplyVolunteer = useCallback(
    (id: string) => dispatch({ type: 'APPLY_VOLUNTEER', opportunityId: id }),
    []
  );

  const handleApproveVolunteer = useCallback(
    (id: string) => dispatch({ type: 'APPROVE_VOLUNTEER', opportunityId: id }),
    []
  );

  const handleRejectVolunteer = useCallback(
    (id: string) => dispatch({ type: 'REJECT_VOLUNTEER', opportunityId: id }),
    []
  );

  const handleAddOpportunity = useCallback(
    (opp: import('./types').VolunteerOpportunity) => dispatch({ type: 'ADD_OPPORTUNITY', opportunity: opp }),
    []
  );

  const handleDeleteOpportunity = useCallback(
    (id: string) => dispatch({ type: 'DELETE_OPPORTUNITY', opportunityId: id }),
    []
  );

  const handleRedeem = useCallback(
    (merchantId: string, offerId: string) =>
      dispatch({ type: 'REDEEM_OFFER', merchantId, offerId }),
    []
  );

  const handleDismissToast = useCallback(
    () => dispatch({ type: 'DISMISS_TOAST' }),
    []
  );

  const handleToast = useCallback(
    (message: string, toastType: 'success' | 'error' | 'info') =>
      dispatch({ type: 'SHOW_TOAST', message, toastType }),
    []
  );

  return (
    <div className="app">
      <Navbar balance={state.profile.ahlenTalerBalance} />

      {state.toast && (
        <Toast
          message={state.toast.message}
          type={state.toast.type}
          onDismiss={handleDismissToast}
        />
      )}

      <Routes>
        <Route path="/" element={<Navigate to={isAuthenticated && user?.role === 'host' ? "/host" : "/volunteer"} replace />} />

        <Route
          path="/volunteer"
          element={
            <>
              <HeroSection />
              <StatsBar stats={state.stats} />
              <VolunteerPage
                opportunities={state.opportunities}
                onLog={handleApplyVolunteer}
                onToast={handleToast}
              />
            </>
          }
        />

        <Route
          path="/host"
          element={
            isAuthenticated && user?.role === 'host' ? (
              <HostPage
                opportunities={state.opportunities}
                onApprove={handleApproveVolunteer}
                onReject={handleRejectVolunteer}
                onAddOpportunity={handleAddOpportunity}
                onDelete={handleDeleteOpportunity}
                onToast={handleToast}
              />
            ) : (
              <Navigate to="/volunteer" replace />
            )
          }
        />

        <Route
          path="/merchants"
          element={
            <MerchantsPage
              merchants={state.merchants}
              balance={state.profile.ahlenTalerBalance}
              onRedeem={handleRedeem}
            />
          }
        />

        <Route
          path="/impact"
          element={<ImpactPage stats={state.stats} />}
        />

        <Route
          path="/funding"
          element={<FundingPage merchants={state.merchants} />}
        />

        <Route
          path="/profile"
          element={<ProfilePage profile={state.profile} />}
        />
      </Routes>

      <footer className="footer">
        <div className="footer__inner">
          <div className="footer__brand">
            <span className="footer__coin">₳</span>
            <span>AhlenTaler</span>
          </div>
          <p className="footer__tagline">{t('footer_tagline')}</p>
          <p className="footer__copy">
            {t('footer_copy')} · <em>{t('footer_disclaimer')}</em>
          </p>
        </div>
      </footer>
    </div>
  );
};

// ─── App (providers wrapper) ───────────────────────────────────────────────────
const App: React.FC = () => (
  <BrowserRouter>
    <LanguageProvider>
      <AuthProvider>
        <AppInner />
      </AuthProvider>
    </LanguageProvider>
  </BrowserRouter>
);

export default App;
