export type Lang = 'en' | 'de';

export const translations = {
  en: {
    // Navbar
    nav_brand: 'AhlenTaler',
    nav_volunteer: 'Volunteer',
    nav_merchants: 'Merchants',
    nav_impact: 'Impact',
    nav_funding: 'Funding',
    nav_profile: 'Profile',
    nav_signout: 'Sign Out',
    nav_wallet_label: 'Wallet balance',

    // Hero
    hero_badge: 'Ahlen Civic Rewards',
    hero_title: 'Turn Volunteer Hours into',
    hero_title_highlight: 'Local Spending Power',
    hero_subtitle:
      'Earn AhlenTaler for every hour you give to your community. Spend them at local shops, cafés, and cultural venues — keeping value in Ahlen.',
    hero_cta_primary: 'Start Volunteering',
    hero_cta_secondary: 'Explore Merchants',
    hero_stat_volunteers: 'Active Volunteers',
    hero_stat_merchants: 'Partner Merchants',
    hero_stat_hours: 'Hours Logged',

    // Stats Bar
    stats_hours: 'Volunteer Hours',
    stats_issued: 'AhlenTaler Issued',
    stats_redeemed: 'AhlenTaler Redeemed',
    stats_businesses: 'Local Businesses',
    stats_impact: 'Economic Impact',
    stats_score: 'Community Score',
    stats_growth: 'Weekly Growth',

    // Volunteer Page
    volunteer_page_title: 'Volunteer Opportunities',
    volunteer_page_subtitle:
      'Choose a shift, log your hours, and earn AhlenTaler — 1 hour = ₳10',
    volunteer_signin_title: 'Sign In to Volunteer',
    volunteer_signin_subtitle:
      'Sign in to browse opportunities and log your hours.',
    volunteer_email_label: 'Email address',
    volunteer_email_placeholder: 'volunteer@ahlen.de',
    volunteer_password_label: 'Password',
    volunteer_password_placeholder: '••••••••',
    volunteer_signin_btn: 'Sign In',
    volunteer_signin_hint: 'Demo account',
    volunteer_signin_credentials: 'volunteer@ahlen.de / demo1234',
    volunteer_invalid_credentials: 'Invalid email or password. Try the demo account below.',
    volunteer_welcome_toast: '🎉 Welcome back, Lena! Ready to make a difference?',

    // Volunteer Card
    vc_spots_left: 'spots left',
    vc_log_btn: 'Log Hours',
    vc_logged_btn: '✓ Logged',
    vc_apply_btn: 'Apply for Activity',
    vc_pending_btn: 'Pending Approval',
    vc_approved_btn: '✓ Approved',
    vc_earn: 'Earn',
    vc_hours: 'h',
    nav_host_portal: 'Host Portal',
    host_signin_hint: 'Demo Host account',
    host_signin_credentials: 'host@ahlen.de / demo1234',
    host_portal_title: 'Hosting Portal',
    host_portal_subtitle: 'Approve volunteer applications and send invites to recruit more helpers',
    host_pending_title: 'Pending Applications',
    host_pending_empty: 'No pending applications to review.',
    host_all_title: 'Manage Opportunities & Recruitment',
    host_approve_btn: 'Approve',
    host_reject_btn: 'Reject',
    host_invite_btn: 'Send Invites',
    vc_category_education: 'Education',
    vc_category_social: 'Social',
    vc_category_environment: 'Environment',
    vc_category_health: 'Health',
    vc_category_culture: 'Culture',

    // Merchants Page
    merchants_page_title: 'Local Merchant Marketplace',
    merchants_page_subtitle:
      'Spend your AhlenTaler at family-owned shops — keeping value in Ahlen',
    merchants_balance_banner: 'Your balance:',
    merchants_balance_unit: 'AhlenTaler',
    merchants_redeem_btn: 'Redeem',
    merchants_redeemed_btn: '✓ Redeemed',
    merchants_not_enough: 'Not enough AhlenTaler. Need ₳',
    merchants_more: 'more.',
    merchants_tier: 'Tier',
    merchants_fund: 'Funding support',

    // Impact Page
    impact_page_title: 'Community Impact',
    impact_page_subtitle:
      'See how volunteer hours and local spending create a stronger Ahlen',
    impact_hours_title: 'Volunteer Hours',
    impact_issued_title: 'AhlenTaler Issued',
    impact_redeemed_title: 'AhlenTaler Redeemed',
    impact_economic_title: 'Local Economic Impact',
    impact_score_title: 'Community Score',
    impact_growth_title: 'Weekly Growth',
    impact_businesses_title: 'Partner Businesses',

    // Funding Page
    funding_page_title: 'Funding Model',
    funding_page_subtitle:
      'How merchants invest in the community and sustain the AhlenTaler ecosystem',
    funding_total: 'Merchant Fund Total',
    funding_pledged: 'pledged',
    funding_credits: 'redeemable credits',

    // Profile Page
    profile_page_title: 'My Profile',
    profile_joined: 'Member since',
    profile_level: 'Level',
    profile_balance: 'Balance',
    profile_hours: 'Hours Volunteered',
    profile_earned: 'Total Earned',
    profile_redeemed: 'Total Redeemed',
    profile_tasks_title: 'Completed Tasks',
    profile_tasks_empty: 'No completed tasks yet. Start volunteering!',
    profile_communities_title: 'My Communities',
    profile_communities_member_since: 'Member since',
    profile_communities_active: 'Active',

    // Community names
    community_youth_name: 'Youth Center Ahlen',
    community_youth_desc: 'Supporting young people through education and mentorship programs.',
    community_green_name: 'Green Ahlen Initiative',
    community_green_desc: 'Protecting Ahlen\'s parks, waterways, and green spaces.',
    community_food_name: 'Tafel Ahlen Food Bank',
    community_food_desc: 'Fighting food insecurity by distributing meals to families in need.',

    // Toast
    toast_dismiss: 'Dismiss',
    toast_logged: 'Logged',
    toast_earned: 'You earned',
    toast_redeemed_at: 'Redeemed',
    toast_at: 'at',

    // Footer
    footer_tagline: 'Volunteer Hours → Local Spending Power → Stronger Ahlen',
    footer_copy: '© 2026 AhlenTaler Civic Rewards · GDG Hackathon Prototype',
    footer_disclaimer: 'No real currency. No real transactions.',

    // Misc
    sign_in_required: 'Please sign in to view this page.',
    back_to_volunteer: 'Go to Volunteer Page',
  },

  de: {
    // Navbar
    nav_brand: 'AhlenTaler',
    nav_volunteer: 'Ehrenamt',
    nav_merchants: 'Händler',
    nav_impact: 'Wirkung',
    nav_funding: 'Förderung',
    nav_profile: 'Profil',
    nav_signout: 'Abmelden',
    nav_wallet_label: 'Guthaben',

    // Hero
    hero_badge: 'Ahlen Bürgerprämien',
    hero_title: 'Verwandle Ehrenamtsstunden in',
    hero_title_highlight: 'Lokale Kaufkraft',
    hero_subtitle:
      'Verdiene AhlenTaler für jede Stunde, die du deiner Gemeinschaft schenkst. Gib sie in lokalen Läden, Cafés und Kultureinrichtungen aus – und halte den Wert in Ahlen.',
    hero_cta_primary: 'Jetzt starten',
    hero_cta_secondary: 'Händler entdecken',
    hero_stat_volunteers: 'Aktive Freiwillige',
    hero_stat_merchants: 'Partnerhändler',
    hero_stat_hours: 'Geleistete Stunden',

    // Stats Bar
    stats_hours: 'Ehrenamtsstunden',
    stats_issued: 'AhlenTaler ausgegeben',
    stats_redeemed: 'AhlenTaler eingelöst',
    stats_businesses: 'Lokale Betriebe',
    stats_impact: 'Wirtschaftliche Wirkung',
    stats_score: 'Gemeinschaftswert',
    stats_growth: 'Wöchentliches Wachstum',

    // Volunteer Page
    volunteer_page_title: 'Ehrenamtsmöglichkeiten',
    volunteer_page_subtitle:
      'Wähle eine Schicht, trage deine Stunden ein und verdiene AhlenTaler – 1 Stunde = ₳10',
    volunteer_signin_title: 'Anmelden zum Ehrenamt',
    volunteer_signin_subtitle:
      'Melde dich an, um Möglichkeiten zu sehen und deine Stunden einzutragen.',
    volunteer_email_label: 'E-Mail-Adresse',
    volunteer_email_placeholder: 'volunteer@ahlen.de',
    volunteer_password_label: 'Passwort',
    volunteer_password_placeholder: '••••••••',
    volunteer_signin_btn: 'Anmelden',
    volunteer_signin_hint: 'Demo-Konto',
    volunteer_signin_credentials: 'volunteer@ahlen.de / demo1234',
    volunteer_invalid_credentials: 'Ungültige E-Mail oder Passwort. Versuche das Demo-Konto.',
    volunteer_welcome_toast: '🎉 Willkommen zurück, Lena! Bereit, etwas zu bewegen?',

    // Volunteer Card
    vc_spots_left: 'Plätze frei',
    vc_log_btn: 'Stunden eintragen',
    vc_logged_btn: '✓ Eingetragen',
    vc_apply_btn: 'Bewerben',
    vc_pending_btn: 'Wartend auf Freigabe',
    vc_approved_btn: '✓ Genehmigt',
    vc_earn: 'Verdiene',
    vc_hours: 'Std.',
    nav_host_portal: 'Veranstalter-Portal',
    host_signin_hint: 'Demo Veranstalter-Konto',
    host_signin_credentials: 'host@ahlen.de / demo1234',
    host_portal_title: 'Veranstalter-Portal',
    host_portal_subtitle: 'Genehmige Bewerbungen und lade Freiwillige ein, um Unterstützung zu gewinnen',
    host_pending_title: 'Ausstehende Bewerbungen',
    host_pending_empty: 'Keine ausstehenden Bewerbungen zur Überprüfung.',
    host_all_title: 'Aktivitäten & Rekrutierung verwalten',
    host_approve_btn: 'Genehmigen',
    host_reject_btn: 'Ablehnen',
    host_invite_btn: 'Einladungen senden',
    vc_category_education: 'Bildung',
    vc_category_social: 'Soziales',
    vc_category_environment: 'Umwelt',
    vc_category_health: 'Gesundheit',
    vc_category_culture: 'Kultur',

    // Merchants Page
    merchants_page_title: 'Lokaler Händlermarktplatz',
    merchants_page_subtitle:
      'Gib deine AhlenTaler bei familiengeführten Geschäften aus – Wert bleibt in Ahlen',
    merchants_balance_banner: 'Dein Guthaben:',
    merchants_balance_unit: 'AhlenTaler',
    merchants_redeem_btn: 'Einlösen',
    merchants_redeemed_btn: '✓ Eingelöst',
    merchants_not_enough: 'Nicht genug AhlenTaler. Benötige noch ₳',
    merchants_more: 'mehr.',
    merchants_tier: 'Stufe',
    merchants_fund: 'Förderunterstützung',

    // Impact Page
    impact_page_title: 'Gemeinschaftliche Wirkung',
    impact_page_subtitle:
      'Sieh, wie Ehrenamtsstunden und lokales Einkaufen Ahlen stärken',
    impact_hours_title: 'Ehrenamtsstunden',
    impact_issued_title: 'AhlenTaler ausgegeben',
    impact_redeemed_title: 'AhlenTaler eingelöst',
    impact_economic_title: 'Lokale wirtschaftliche Wirkung',
    impact_score_title: 'Gemeinschaftswert',
    impact_growth_title: 'Wöchentliches Wachstum',
    impact_businesses_title: 'Partnerbetriebe',

    // Funding Page
    funding_page_title: 'Fördermodell',
    funding_page_subtitle:
      'Wie Händler in die Gemeinschaft investieren und das AhlenTaler-Ökosystem stärken',
    funding_total: 'Gesamtfonds der Händler',
    funding_pledged: 'zugesagt',
    funding_credits: 'einlösbare Guthaben',

    // Profile Page
    profile_page_title: 'Mein Profil',
    profile_joined: 'Mitglied seit',
    profile_level: 'Stufe',
    profile_balance: 'Guthaben',
    profile_hours: 'Ehrenamtsstunden',
    profile_earned: 'Gesamt verdient',
    profile_redeemed: 'Gesamt eingelöst',
    profile_tasks_title: 'Abgeschlossene Aufgaben',
    profile_tasks_empty: 'Noch keine Aufgaben abgeschlossen. Fang an zu helfen!',
    profile_communities_title: 'Meine Gemeinschaften',
    profile_communities_member_since: 'Mitglied seit',
    profile_communities_active: 'Aktiv',

    // Community names
    community_youth_name: 'Jugendzentrum Ahlen',
    community_youth_desc: 'Unterstützung junger Menschen durch Bildungs- und Mentoring-Programme.',
    community_green_name: 'Grünes Ahlen Initiative',
    community_green_desc: 'Schutz der Parks, Gewässer und Grünflächen Ahlens.',
    community_food_name: 'Tafel Ahlen Lebensmittelbank',
    community_food_desc: 'Bekämpfung von Lebensmittelarmut durch Ausgabe von Mahlzeiten an bedürftige Familien.',

    // Toast
    toast_dismiss: 'Schließen',
    toast_logged: 'Eingetragen',
    toast_earned: 'Du hast verdient',
    toast_redeemed_at: 'Eingelöst',
    toast_at: 'bei',

    // Footer
    footer_tagline: 'Ehrenamtsstunden → Lokale Kaufkraft → Stärkeres Ahlen',
    footer_copy: '© 2026 AhlenTaler Bürgerprämien · GDG-Hackathon-Prototyp',
    footer_disclaimer: 'Keine echte Währung. Keine echten Transaktionen.',

    // Misc
    sign_in_required: 'Bitte melde dich an, um diese Seite zu sehen.',
    back_to_volunteer: 'Zur Ehrenamtsseite',
  },
} as const;

export type TranslationKey = keyof typeof translations.en;
