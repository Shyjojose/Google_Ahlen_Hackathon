## Plan: AhlenTaler React POC

Build a lightweight single-page React + TypeScript app that demonstrates the AhlenTaler civic rewards platform in one hour.

TL;DR: Create a simple volunteer-to-reward workflow that converts student volunteer hours into local economic value. The app will show a profile, earned AhlenTalers balance, available volunteer shifts, and local merchants that accept the points. The design will use mocked open-source database and wallet APIs so the prototype is deliverable in 60 minutes.

Features
1. Hero and mission statement
   - A landing section describing Ahlen’s crisis and the AhlenTaler value proposition.
   - Clear messaging: volunteer hours become local spending power, not cash.
2. Volunteer opportunities
   - A list of open shifts for social programs, schools, and community services.
   - Each shift shows time, organization, and AhlenTaler reward.
   - Users can log a volunteer hour with one click.
3. Profile and community points
   - A student profile card showing name, role, and AhlenTalers balance.
   - Earned points are called AhlenTalers and are calculated as a simple multiplier of logged volunteer hours (e.g. 1 hour = 10 AhlenTalers).
   - The app tracks total volunteer hours, weekly impact, and current wallet balance.
4. Merchant marketplace
   - A set of local businesses with reward offers and point prices.
   - Students can spend AhlenTalers only at participating family-owned merchants.
   - Redeeming a reward deducts the correct amount from the profile balance.
5. Statistics and community impact
   - Summary metrics for total hours volunteered, total AhlenTalers issued, and local shops supported.
   - A lightweight progress card showing how many points are in circulation and how they stay in the local economy.
   - A simple “community benefit” section explaining the social impact.
6. Funding model for businesses
   - Mocked funding support: merchants can contribute a local-business fund or sponsorship pool.
   - The app will include a note that businesses can fund the reward program, co-finance point redemptions, or donate matching credits to increase local purchasing power.
   - In the prototype, this appears as a merchant fund balance and a “merchant support” summary.

How community points are implemented
- Points definition: AhlenTalers are earned by volunteer hours and cannot be converted to cash.
- Calculation rule: 1 volunteer hour = 10 AhlenTalers.
- The wallet balance is updated when the user logs a completed shift.
- Redeeming at a merchant subtracts the required amount from the profile balance and updates both the profile and merchant availability.
- The app stores earned, spent, and available totals in a simple local state model.

Profile system
- Basic profile object with fields: name, role, volunteer hours completed, AhlenTalers balance, and volunteer history count.
- The profile summary is displayed on the main page and updates reactively.
- The profile shows community metrics such as total hours volunteered and local merchant visits.
- This prototype does not implement authentication, but the structure supports one student profile view.

How businesses can fund it
- The funding model is represented by merchant sponsorship data.
- Businesses can pledge a matching AhlenTaler pool to reduce the effective cost of rewards.
- A local merchant can be represented with a fund balance or support tier that shows their investment in the program.
- In production, this would connect to business wallets or sponsorship accounts in the open-source wallet API.
- For the POC, mock API data will include `fundingSupport` and `redeemableCredits` for each merchant.

Statistical part
- The app calculates and displays aggregate figures:
   - Total volunteer hours completed across all shifts
   - Total AhlenTalers issued to the student
   - Total AhlenTalers redeemed at merchants
   - Number of local businesses participating
- A simple computed metric: local economic impact = redeemed points × local multiplier.
- A “community score” card explains the correlation between volunteer time and local spending power.
- These stats are derived from mock data and update immediately when actions occur.

Why this helps the community
- Reduces budget pressure by using volunteer time instead of cash subsidies.
- Keeps spending within Ahlen by limiting redemptions to nearby independent merchants.
- Supports understaffed social programs and schools through direct volunteer participation.
- Strengthens local business resilience by routing rewards into the local economy.
- Builds civic pride with visible impact metrics and a transparent volunteer-to-reward cycle.

Steps
1. Scaffold a fresh Vite React TypeScript app in the empty workspace.
2. Define the core data model in `src/api/mockApi.ts`:
   - volunteer opportunities,
   - student profile,
   - merchants,
   - funding and statistics data.
3. Build the main page in `src/App.tsx` with sections for hero, profile, volunteer shifts, merchants, and stats.
4. Implement state and action handlers for logging volunteer hours, earning AhlenTalers, and redeeming merchant rewards.
5. Add a profile summary and statistics cards that recompute totals on each action.
6. Add simple CSS in `src/styles.css` for a civic-tech look, responsive cards, and buttons.
7. Verify the main flows and the correctness of point calculations.

Relevant files
- `package.json` / `vite.config.ts` / `tsconfig.json` — project scaffold and build config
- `src/main.tsx` — app bootstrap
- `src/App.tsx` — main POC page and state flow
- `src/api/mockApi.ts` — mocked database/wallet integration layer
- `src/styles.css` — styling for hero, cards, and buttons

Verification
1. Run `npm install` and `npm run dev`
2. Open the local app and confirm the landing hero appears
3. Click a volunteer opportunity and confirm AhlenTalers increase
4. Redeem points at a merchant and confirm profile balance and merchant data update
5. Confirm the statistics cards update correctly after each action
6. Confirm the app runs without TypeScript or runtime errors

Decisions
- Use TypeScript with Vite for a modern React POC
- Keep the app frontend-only with mocked API calls for database and wallet behavior
- Focus on the volunteer reward workflow, profile system, and local merchant funding model
- Represent the business funding model in mock merchant data rather than building a full backend

Further Considerations
1. If there is time, add volunteer history and merchant funding settings.
2. Keep all data local so the one-hour build remains realistic.
