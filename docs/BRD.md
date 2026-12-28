# CRICKPULSE 2.0
## COMPLETE BUSINESS REQUIREMENTS DOCUMENT (BRD) & CODEX MASTER DEVELOPMENT PROMPT

**Project Name:** CrickPulse  
**Project Type:** Cricket Tournament Management Ecosystem  
**Version:** 3.0  
**Development Platform:** OpenAI Codex  
**Existing Website:** https://cricket-zeta-jade.vercel.app  
**Tagline:** Every Ball. Every Moment. One Pulse.

**Primary Deliverables:**
1. Complete Responsive Website Redesign.
2. Android Mobile Application.
3. Ground TV / LED Scoreboard.
4. Organizer Dashboard.
5. Master Admin Dashboard.
6. Integrated Cricket Management Backend.

> **Owner-approved scope clarification (2026-12-20):** Player Trade is excluded from CrickPulse 2.0. All references to auction functionality in this BRD mean Player Auction only. Do not design or implement a player-trade workflow.

> **Owner-approved branding clarification (2026-12-20):** The supplied CrickPulse logo pack, including the derived square app icon, is approved as the official branding source for later implementation.

---

# PART A – PROJECT OVERVIEW

## 1. Project Introduction

CrickPulse is an existing cricket tournament management platform designed to simplify cricket tournament operations, player registration, team management, match scheduling, live scoring, player statistics, auction management and public cricket information.

The objective is to transform the existing CrickPulse platform into a modern, premium, professional and fully integrated cricket management ecosystem.

The project must include:

- Complete existing website UI/UX redesign.
- New CrickPulse branding and logo implementation.
- Premium Dark and Light themes.
- Fully responsive website for all devices.
- Android mobile application.
- Mobile-friendly organizer management.
- Professional live scoring experience.
- Live auction functionality.
- Public live cricket experience.
- Ground TV / LED scoreboard.
- Real-time synchronization.
- Secure role-based administration.

This is an upgrade and expansion of an existing production application.

**Do not build a completely independent replacement system.**

Preserve existing business logic, database, cricket calculations, authentication, tournament information and working functionality.

## 2. Project Vision

Create a single connected cricket platform where tournament organizers can manage complete tournaments while cricket fans can access live cricket information from any device.

The ecosystem must connect:

- Website.
- Android application.
- Organizer dashboard.
- Master admin dashboard.
- Scorer interface.
- Public live score.
- Live auction.
- Ground LED scoreboard.

All platforms must use the same verified backend and database.

## 3. Business Objectives

1. Improve the overall CrickPulse brand identity.
2. Modernize the existing website.
3. Provide a premium cricket broadcast-style interface.
4. Improve user experience across all devices.
5. Develop an Android application for Google Play Store.
6. Provide public cricket information without mandatory login.
7. Simplify tournament administration.
8. Improve mobile live scoring.
9. Maintain accurate cricket scoring calculations.
10. Provide live auction management.
11. Support ground LED displays.
12. Improve system security.
13. Improve performance and maintainability.
14. Support multilingual users.
15. Maintain a scalable architecture for future growth.

## 4. Target Users

- Cricket tournament organizers.
- Village cricket associations.
- Softball cricket tournament organizers.
- School cricket tournaments.
- Cricket clubs.
- Team managers.
- Match scorers.
- Cricket players.
- Cricket fans.
- Master administrators.

The platform must be simple enough for non-technical tournament organizers.

---

# PART B – EXISTING PROJECT AUDIT

## 5. Mandatory Repository Analysis

Before making any changes, inspect the complete existing repository.

Analyze:

### Frontend
- Next.js architecture.
- React components.
- TypeScript configuration.
- App Router and existing routes.
- Existing layouts.
- Navigation.
- Design system.
- CSS and styling.
- Responsive components.
- Existing themes.
- Localization.
- PWA functionality.

### Backend
- Supabase integration.
- Existing API routes.
- Server actions.
- Authentication.
- Database access.
- Realtime subscriptions.
- Storage integration.
- Cloudinary integration.

### Database
- Existing database schema.
- All tables.
- Foreign keys.
- Relationships.
- Functions.
- Triggers.
- Views.
- Migrations.
- Row Level Security policies.
- Existing scoring data model.
- Auction data model.

### Existing Business Functionality
- Tournament management.
- Season management.
- Team management.
- Player registration.
- Player card generation.
- Match management.
- Playing XI.
- Live scoring.
- Ball-by-ball data.
- Commentary.
- Wagon Wheel.
- Player Auction.
- Auction budgets.
- Public live scores.
- Points tables.
- Player statistics.
- Team statistics.
- Match posters.
- Announcements.
- Admin management.

### Deployment
- Vercel configuration.
- Environment variables.
- Supabase configuration.
- Cloudinary configuration.
- Existing PWA setup.
- Build and deployment scripts.

## 6. Feature Inventory

Create a complete inventory and classify every existing feature as:

1. Implemented and working.
2. Implemented but needs improvement.
3. Partially implemented.
4. Missing.
5. Broken.
6. New requirement.

Create a gap analysis report.

Identify existing functionality that should be reused instead of recreated.

## 7. Existing Audit Findings

An earlier repository audit reported the following items that must be reverified against the current code:

- Existing Next.js and TypeScript application.
- Supabase backend.
- Existing cricket scoring and atomic scoring functions.
- Existing RLS and role authorization.
- Cloudinary media integration.
- Existing English, Tamil and Sinhala translation dictionaries.
- Existing public website and PWA.
- Existing live auction and tournament modules.
- Existing automated scoring tests.

The earlier audit also identified technical debt, including lint errors, incomplete authenticated E2E coverage, upload-signing abuse protection, security headers and observability.

Do not assume these findings are still unchanged. Run fresh checks and establish the actual current baseline before making decisions.

---

# PART C – FINAL BRANDING AND UI/UX DESIGN

## 8. Mandatory Approved CrickPulse Logo

Use the exact logo supplied by the project owner.

The approved logo includes:

- CrickPulse wordmark.
- Cricket stumps.
- Red cricket ball.
- Blue curved swoosh.
- Blue heartbeat / pulse underline.
- Tagline: Every Ball. Every Moment. One Pulse.

The user-provided logo image is the final branding source.

Do not generate another logo.

Do not replace it with a generic cricket icon.

Do not change the approved wordmark.

Do not remove the heartbeat symbol.

Do not recreate the logo using ordinary text when the original asset is available.

### Logo implementation

Prepare appropriate variants for:

- Website header.
- Website footer.
- Desktop navigation.
- Mobile navigation.
- Android launcher.
- Android adaptive icon.
- Android splash screen.
- Organizer dashboard.
- Master admin dashboard.
- Loading screens.
- Match sharing.
- Social sharing.
- Favicon.

Preserve the original logo proportions.

Create dark-background and light-background logo variants only through appropriate asset treatment, without changing the logo identity.

Use transparent PNG or SVG assets where available.

## 9. Approved UI Reference Images

Two UI reference images have been supplied.

They are mandatory design references.

### Reference 1
Premium CrickPulse mobile application screens featuring:

- Home.
- Live Scorecard.
- Tournament.
- Player Profile.

### Reference 2
Complete Dark and Light theme showcase featuring:

- Home.
- Live Match.
- Scorecard.
- Tournament Points Table.
- Teams.
- Player Profile.

Recreate these designs as real application interfaces.

Do not use the screenshots as page backgrounds.

Do not merely display the screenshots inside a web page.

Implement actual interactive components with real data.

Match the visual identity, spacing, layout, typography, cards, icons and colour hierarchy as closely as reasonably possible.

## 10. Global Design Direction

**Design style:** Premium professional cricket broadcast UI.

Primary characteristics:

- Dark navy backgrounds.
- Electric blue accents.
- Clean white typography.
- Blue gradient buttons.
- Modern rounded cards.
- Professional sports statistics.
- Tournament banners.
- Team logo cards.
- Player profile cards.
- Clear scorecard tables.
- Subtle blue borders.
- Professional navigation.
- Smooth and restrained animations.

Avoid:

- Neon green as the primary accent.
- Unrelated purple or orange branding.
- Generic SaaS dashboard designs.
- Excessive gradients.
- Excessive glow effects.
- Inconsistent icons.
- Oversized decorative graphics.
- Poor text contrast.

## 11. Dark Theme – Default

Use the following initial design tokens:

| Token | Value |
|---|---|
| Main Background | #050D1C |
| Secondary Background | #0A1628 |
| Card Background | #102139 |
| Primary Blue | #007BFF |
| Electric Blue | #00BFFF |
| Primary Text | #FFFFFF |
| Secondary Text | #94A3B8 |
| Border | #203650 |
| LIVE | #FF303F |
| Success | #22C55E |
| Warning | #F59E0B |

Create reusable CSS variables or equivalent theme tokens.

## 12. Light Theme

Use the matching approved Light Theme.

| Token | Value |
|---|---|
| Main Background | #F4F7FC |
| Card Background | #FFFFFF |
| Primary Blue | #0066FF |
| Electric Blue | #009DFF |
| Primary Text | #0F172A |
| Secondary Text | #64748B |
| Border | #DCE5F0 |
| LIVE | #DC2626 |
| Success | #16A34A |
| Warning | #D97706 |

Light Theme must have the same information hierarchy and functionality as Dark Theme.

Do not simply invert the Dark Theme colours.

## 13. Theme Management

Provide:

1. Dark Theme.
2. Light Theme.
3. System Default.

Dark Theme must be the initial default.

Users must be able to change themes.

Save theme preferences locally.

Apply theme changes instantly.

Maintain theme consistency across:

- Website.
- Android application.
- Organizer dashboard.
- Master admin dashboard.
- Scorecards.
- Tables.
- Forms.
- Dialogs.
- Charts.
- Notifications.

Do not allow a page to remain in a different theme from the selected global theme.

Tournament-specific branding may remain independently configurable.

## 14. Mandatory LIVE Colour Rule

Every active LIVE indicator must be red.

Use red for:

- LIVE badges.
- Live Matches.
- Live Now.
- Live Score.
- Live Auction.
- Live Scoring.
- Live navigation indicator.
- Active live match status.

Use a subtle pulsing red dot for active events.

Do not use blue or green for active LIVE status.

Respect reduced-motion preferences.

Completed matches and upcoming matches must have separate status styling.

---

# PART D – COMPLETE RESPONSIVE WEBSITE REDESIGN

## 15. Website Redesign Objective

The existing website must receive a complete UI/UX redesign.

Existing CrickPulse website:

https://cricket-zeta-jade.vercel.app

The new website must follow the approved CrickPulse branding and supplied reference images.

Do not limit redesign to the landing page.

Redesign all existing public, organizer and master admin pages.

Maintain the same backend and existing business logic.

## 16. Responsive Website Requirements

Support:

- 320px mobile.
- 360px mobile.
- 375px mobile.
- 390px mobile.
- 414px mobile.
- 480px mobile.
- 768px tablet.
- 820px tablet.
- 1024px laptop/tablet.
- 1280px desktop.
- 1440px desktop.
- 1920px Full HD.
- 2560px 2K.
- 3840px 4K.

Requirements:

- No unintended horizontal overflow.
- No overlapping text.
- No broken layouts.
- No distorted images.
- Responsive navigation.
- Responsive typography.
- Responsive cards.
- Responsive tables.
- Responsive charts.
- Mobile-friendly forms.
- Touch-friendly controls.
- Proper image sizing.
- Appropriate content widths.
- Proper spacing.

Do not simply stretch mobile layouts to fit desktop displays.

Use adaptive layouts for desktop, tablet and mobile.

## 17. Public Website Navigation

Implement a modern public navigation system.

Recommended desktop navigation:

- CrickPulse Logo.
- Home.
- Live Scores.
- Tournaments.
- Teams.
- Players.
- Announcements.
- Search.
- Theme.
- Language.
- Organizer Login.

Mobile navigation:

- Home.
- Live.
- Tournaments.
- Teams.
- More.

Use fixed bottom navigation on mobile.

Selected navigation items must use the approved blue accent.

LIVE must remain red.

## 18. Public Landing Page

Redesign the complete home page.

Include:

- Approved CrickPulse logo.
- Tagline.
- Professional cricket hero section.
- Featured tournaments.
- Live matches.
- Upcoming matches.
- Recent results.
- Tournament shortcuts.
- Team shortcuts.
- Player shortcuts.
- Announcements.
- Public live score access.
- Organizer login.
- Footer.
- Social sharing.

The public landing page must clearly communicate the CrickPulse platform.

Do not force public users to sign in.

## 19. Public Cricket Pages

Redesign:

- All tournaments.
- Tournament details.
- Tournament fixtures.
- Tournament points table.
- Tournament statistics.
- All matches.
- Live matches.
- Upcoming matches.
- Completed matches.
- Live scorecard.
- Full scorecard.
- Commentary.
- Match statistics.
- Wagon Wheel.
- Team listing.
- Team profile.
- Team squad.
- Player listing.
- Player profile.
- Announcements.
- Public auction.

## 20. Organizer Dashboard Redesign

Completely redesign the organizer dashboard.

Include:

- Overview.
- Tournament summary.
- Team summary.
- Player summary.
- Match summary.
- Live match status.
- Upcoming matches.
- Recent results.
- Registration statistics.
- Auction summary.
- Quick actions.
- Announcements.
- Reports.

Create an organized desktop sidebar and mobile navigation drawer.

Do not expose unauthorized tournaments.

## 21. Master Admin Dashboard Redesign

Preserve the existing Master Admin functionality.

Redesign the UI for:

- Global dashboard.
- Organizer management.
- Tournament management.
- User management.
- System overview.
- Reports.
- Permissions.
- Existing administrative tools.

Keep existing Master Admin privileges.

Do not remove or downgrade the existing master-level access.

---

# PART E – ANDROID APPLICATION DEVELOPMENT

## 22. Android Application Objective

Develop a professional Android application named:

**CrickPulse**

The application must be suitable for Google Play Store publication.

It must use the same CrickPulse branding and backend as the website.

The Android app must provide a genuine mobile experience rather than merely displaying the website in a basic WebView.

## 23. Technology Selection

Analyze the existing Next.js repository before choosing the mobile framework.

Compare:

- Capacitor.
- React Native.
- Expo.

Evaluate:

- Existing frontend reuse.
- Native capabilities.
- UI performance.
- Supabase integration.
- Realtime functionality.
- Authentication.
- Push notifications.
- Maintainability.
- Play Store compatibility.

Provide a recommendation with technical justification.

Do not automatically create a duplicate backend.

If Capacitor is appropriate, reuse compatible existing web components and implement native functionality.

If React Native is more suitable, create a separate mobile application with shared APIs and business logic where practical.

## 24. Android Navigation

Use the approved bottom navigation:

1. Home.
2. Live.
3. Tournaments.
4. Teams.
5. More.

Implement:

- Back button.
- Navigation history.
- Deep links.
- Theme selection.
- Language selection.
- Notification access.
- Secure authentication.

## 25. Android Screen Requirements

### Main Screens
- Splash.
- Welcome.
- Home.
- Live Matches.
- Live Match Details.
- Scorecard.
- Commentary.
- Match Statistics.
- Wagon Wheel.
- Tournaments.
- Points Table.
- Teams.
- Team Profile.
- Players.
- Player Profile.
- Announcements.
- Auction.

### Organizer Screens
- Organizer Login.
- Organizer Registration.
- Forgot Password.
- Organizer Dashboard.
- Tournament Management.
- Team Management.
- Player Management.
- Match Management.
- Live Scoring.
- Auction Management.

### Settings
- More.
- Theme.
- Language.
- Notifications.
- About.
- Privacy.
- Help.
- Share App.

Create additional screens for all existing workflows discovered during repository analysis.

## 26. Android Splash and App Icon

Use the approved CrickPulse logo.

Create:

- Splash screen.
- Adaptive launcher icon.
- Standard launcher icon.
- Notification icon.
- Play Store icon.
- Appropriate Android branding assets.

Do not introduce a different logo for the mobile application.

---

# PART F – COMPLETE CRICKET BUSINESS FUNCTIONALITY

## 27. Authentication and User Roles

Preserve existing authentication and authorization.

Required user categories:

### Public User
- No mandatory login.
- Read-only public access.
- View tournaments.
- View matches.
- View scores.
- View teams.
- View players.
- View statistics.
- View announcements.
- View public auction.

### Organizer
- Secure login.
- Register where supported.
- Manage authorized tournaments.
- Manage teams.
- Manage players.
- Manage matches.
- Manage scoring.
- Manage auction.
- Manage announcements.
- Access reports.

### Master Admin
- Existing master admin login.
- Global authorized access.
- Manage organizers.
- Manage tournaments.
- Manage users.
- Access existing administrative features.
- Manage system permissions.

### Scorer
If the existing system has an assigned scorer role, preserve it.

Scorers must only access matches assigned to them.

Do not create duplicate role systems.

Do not remove existing master admin permissions.

Enforce all permissions at the backend level.

## 28. Tournament Management

Preserve and improve:

- Tournament creation.
- Tournament editing.
- Tournament deletion according to existing permissions.
- Tournament hide/unhide.
- Tournament logo.
- Tournament banner.
- Tournament format.
- Overs configuration.
- Season management.
- Tournament dates.
- Teams.
- Player registration.
- Fixtures.
- Match scheduling.
- Points table.
- Net Run Rate.
- Playoffs.
- Tournament statistics.
- Tournament announcements.
- Tournament reports.

Hidden tournaments must not appear in public listings.

Hide must not permanently delete data.

Preserve existing tournament-specific configurations.

## 29. Team Management

Implement or preserve:

- Create team.
- Edit team.
- Team logo upload.
- Team details.
- Team squad.
- Team captain.
- Player assignment.
- Team statistics.
- Team performance.
- Team match history.
- Team auction budget.
- Team auction spending.
- Remaining auction budget.

## 30. Player Management

Implement or preserve:

- Player registration.
- Player profile.
- Player photograph.
- Player name.
- Registration number.
- Serial number.
- Playing role.
- Batting style.
- Bowling style.
- Phone number for authorized administrators.
- Team assignment.
- Batting statistics.
- Bowling statistics.
- Tournament statistics.
- Auction history.
- Player performance.
- Player achievements.

Public profiles must not expose private phone numbers.

## 31. Player Registration

Preserve the existing player registration workflow.

Support:

- Player name.
- Player photo.
- Playing role.
- Batting style.
- Bowling style.
- Phone number.
- Registration number.
- Automatic serial number.

Preserve existing serial numbering rules.

Prevent duplicate registration according to existing business rules.

Support mobile camera and gallery selection.

## 32. Player Card Templates

Preserve and improve existing player card functionality.

Include:

- Multiple card templates.
- Template preview.
- Template selection.
- Hide/unhide individual elements.
- Player photograph.
- Player name.
- Playing role.
- Batting style.
- Bowling style.
- Registration number.
- Serial number.
- Authorized contact information.
- Automatic card generation.
- Individual JPG download.
- Bulk JPG download.

Do not add unrelated fields to the existing tournament creation form.

Keep player card template configuration in its appropriate module.

## 33. Match Management

Support:

- Create match.
- Edit match.
- Tournament selection.
- Team selection.
- Match format.
- Overs.
- Match schedule.
- Venue where supported.
- Playing XI.
- Substitute players where supported.
- Toss.
- Innings.
- Start match.
- Complete match.
- Match result.
- Man of the Match.

Preserve existing match lifecycle rules.

## 34. Live Cricket Scoring

This is one of the most important modules.

Preserve the existing scoring architecture and cricket business logic.

### Scoring actions

- 0 runs.
- 1 run.
- 2 runs.
- 3 runs.
- 4 runs.
- 5 runs.
- 6 runs.
- Wicket.
- Wide.
- No Ball.
- Bye.
- Leg Bye.
- Penalty runs where supported.

### Match controls

- Start innings.
- End over.
- Change bowler.
- Change striker.
- Change non-striker.
- Change batter.
- End innings.
- Start next innings.
- Complete match.
- Undo last ball.

### Score display

- Total runs.
- Wickets.
- Overs.
- Current run rate.
- Required run rate.
- Target.
- Current batsmen.
- Current bowler.
- Partnership.
- Fall of wickets.
- Last six balls.
- Last five overs where supported.

### Critical rules

- Preserve existing cricket calculations.
- Prevent duplicate submissions.
- Handle concurrent scoring safely.
- Maintain correct strike rotation.
- Maintain correct legal-ball calculations.
- Correctly handle extras.
- Correctly handle bowler statistics.
- Correctly handle wickets.
- Maintain innings transitions.
- Maintain match completion integrity.

Do not rewrite scoring calculations without regression tests.

## 35. Live Commentary

Reuse the existing Live Commentary implementation.

Support:

- Ball-by-ball commentary.
- Wicket commentary.
- Boundary commentary.
- Over summaries.
- Partnership updates.
- Match updates.

Commentary must synchronize with the live score.

Do not create a duplicate commentary database system.

## 36. Wagon Wheel

Preserve the existing Wagon Wheel functionality.

Ensure:

- Correct shot directions.
- Accurate shot positions.
- Proper cricket ground orientation.
- Player name where supported.
- Run values.
- Boundary indicators.
- Mobile compatibility.
- Desktop compatibility.
- TV compatibility where appropriate.

Do not remove existing Wagon Wheel data or calculations.

## 37. Player Auction

Preserve and improve the existing Player Auction architecture. Player Trade is explicitly out of scope.

Preserve the existing tournament-wise Auction Budget configuration (Option C).

Implement or improve:

- Player selection.
- Team selection.
- Bidding.
- Bid points.
- Current bid.
- Sold status.
- Unsold status.
- Auction history.
- Team spending.
- Remaining budget.
- Automatic team squad assignment.
- Top 5 most expensive players.
- Auction summary.

Ensure auction completion is atomic.

A sold player must not be assigned to multiple teams.

Prevent invalid budget transactions.

## 38. Public Live Auction Display

Create or improve a public live auction display.

Display:

- Player photograph.
- Player name.
- Playing role.
- Player statistics.
- Base points.
- Current bid.
- Bidding team.
- Team logo.
- SOLD / UNSOLD status.
- Final sold points.

Use existing Supabase Realtime infrastructure.

Active auction status must be red LIVE.

---

# PART G – GROUND TV / LED SCOREBOARD

## 39. Ground Display Objective

Develop a dedicated professional TV / LED scoreboard.

Example route:

/scoreboard/[matchId]

Use the same public match data as the website and Android application.

## 40. Scoreboard Display

Include:

- Tournament logo.
- Tournament name.
- Team logos.
- Team names.
- Current score.
- Wickets.
- Overs.
- Batsmen.
- Bowler.
- Run rate.
- Required run rate.
- Target.
- Partnership.
- Last six balls.
- Match status.

## 41. Scoreboard Animations

Support:

- FOUR.
- SIX.
- WICKET.
- Innings break.
- Match result.

Use controlled broadcast-style animations.

Avoid unnecessary effects.

## 42. Supported Devices

- Android Smart TV browsers.
- Android TV Boxes.
- Laptop connected to LED TV.
- Desktop browser.
- Large monitors.
- Mobile browser.

Requirements:

- Full-screen mode.
- Large readable typography.
- Landscape-oriented layout where appropriate.
- Proper scaling.
- Real-time updates.
- Reconnection handling.

The TV must not require a separate scoring input.

Scorer updates must automatically appear on the display.

Support multiple simultaneous matches on different grounds.

---

# PART H – REALTIME ARCHITECTURE

## 43. Shared Data Architecture

Use the existing verified Supabase architecture.

Expected data flow:

Scorer Mobile Application  
↓  
Existing Scoring Logic  
↓  
Supabase Database  
↓  
Supabase Realtime  
↓  
Website Live Score  
↓  
Android Live Score  
↓  
Ground TV / LED Scoreboard

All clients must use the same source of truth.

## 44. Realtime Requirements

- Reuse existing subscriptions.
- Prevent duplicate subscriptions.
- Clean up subscriptions correctly.
- Reconnect after network interruption.
- Handle stale data.
- Prevent duplicate events.
- Handle simultaneous matches.
- Handle concurrent scoring safely.
- Provide suitable fallback refresh.

Offline scoring must not be advertised as supported unless safe local persistence and conflict resolution are implemented and tested.

---

# PART I – NOTIFICATIONS AND NATIVE FEATURES

## 45. Android Push Notifications

Evaluate Firebase Cloud Messaging or another compatible provider.

Support:

- Match starting.
- Match live.
- Wicket.
- Four.
- Six.
- Match result.
- Tournament announcement.
- Player registration announcement.
- Auction starting.
- Favourite team updates.

Allow notification preferences.

Avoid duplicate notifications.

Open the relevant screen when a notification is tapped.

## 46. Native Features

Implement where appropriate:

- Native splash screen.
- Camera access.
- Gallery access.
- File download.
- Native sharing.
- Deep links.
- Secure token storage.
- Back navigation.
- Pull-to-refresh.
- Network connectivity detection.
- Keyboard-aware forms.
- Safe-area support.

Request only necessary permissions.

---

# PART J – MULTILINGUAL SUPPORT

## 47. Language Requirements

Preserve existing language support discovered in the repository.

Required primary languages:

- English.
- Tamil.

Preserve Sinhala support if already implemented.

Use centralized translation dictionaries.

Avoid hardcoded text.

Ensure Tamil text is correctly displayed.

Support language switching.

Save language preference locally.

Ensure layouts work with all supported languages.

---

# PART K – SECURITY AND DATABASE

## 48. Database Protection

Preserve the existing Supabase database.

Before modifying any table:

1. Inspect existing schema.
2. Identify current relationships.
3. Inspect migration history.
4. Inspect existing RLS policies.
5. Document the reason for the change.
6. Prepare migration scripts.
7. Prepare rollback strategy.

Do not create duplicate tables.

Do not delete existing tables.

Do not rename or replace the existing ball_by_ball table without a verified migration plan.

Preserve existing database records.

## 49. Security Requirements

Implement:

- Supabase Row Level Security.
- Server-side authorization.
- Secure authentication.
- Secure API endpoints.
- Input validation.
- Upload validation.
- Rate limiting where appropriate.
- Secure session handling.
- Protected admin routes.
- Organizer ownership checks.
- Scorer assignment checks.
- Auction transaction protection.
- Secure media signing.
- Security headers.
- Audit logging.

Never expose:

- Supabase service-role keys.
- Database passwords.
- Cloudinary secrets.
- Private API credentials.
- Administrative secrets.

Public users must have read-only permissions.

Do not expose private player information.

## 50. Upload Security

Review Cloudinary upload signing.

Implement:

- Media-type permission matrix.
- File size validation.
- MIME type validation.
- Secure signed uploads.
- Rate limiting for public uploads.
- Appropriate signature expiry.
- Upload audit events.

Only authorized roles can upload media to appropriate folders.

---

# PART L – PERFORMANCE AND ACCESSIBILITY

## 51. Performance

Optimize:

- Initial loading.
- Page navigation.
- Image loading.
- Scorecard rendering.
- Realtime subscriptions.
- Database queries.
- Large player lists.
- Tournament listings.
- Mobile network usage.
- Android memory usage.
- Battery consumption.

Use:

- Pagination.
- Lazy loading.
- Image optimization.
- Appropriate caching.
- Efficient queries.
- Reusable components.

Measure Core Web Vitals and Lighthouse performance on staging.

## 52. Accessibility

Implement:

- Readable font sizes.
- Accessible contrast.
- Keyboard navigation.
- Screen reader labels.
- Visible focus indicators.
- Clear form labels.
- Proper error messages.
- Touch targets of approximately 48dp on mobile.
- Reduced-motion support.

Test both themes.

---

# PART M – SEO AND PUBLIC SHARING

## 53. Website SEO

Implement:

- Page-specific titles.
- Page descriptions.
- Canonical URLs.
- Sitemap.
- Robots.txt.
- Open Graph metadata.
- Twitter metadata.
- Localized metadata.
- Dynamic tournament sharing previews.
- Dynamic player sharing previews.
- Match sharing previews.

Do not expose private tournament information through metadata.

## 54. Sharing

Support sharing of:

- Live match.
- Scorecard.
- Tournament.
- Team.
- Player.
- Auction.
- Match poster.
- Android application.

Use the native Android sharing interface where appropriate.

---

# PART N – COMPLETE SCREEN INVENTORY

## 55. Website and Android Screen Coverage

Create and validate a complete screen inventory from the actual repository.

Minimum proposed inventory:

### Public Screens
1. Home.
2. All Live Matches.
3. Live Match.
4. Full Scorecard.
5. Commentary.
6. Match Statistics.
7. Wagon Wheel.
8. Upcoming Matches.
9. Match Results.
10. All Tournaments.
11. Tournament Details.
12. Fixtures.
13. Points Table.
14. Tournament Statistics.
15. Top Run Scorers.
16. Top Wicket Takers.
17. All Teams.
18. Team Profile.
19. Team Squad.
20. All Players.
21. Player Profile.
22. Player Statistics.
23. Public Player Registration.
24. Public Auction.
25. Announcements.
26. Search.
27. Ground Scoreboard.

### Organizer Screens
28. Organizer Login.
29. Organizer Registration.
30. Forgot Password.
31. Organizer Dashboard.
32. Tournament Management.
33. Create Tournament.
34. Tournament Settings.
35. Team Management.
36. Player Management.
37. Player Registration Management.
38. Player Card Templates.
39. Match Management.
40. Create Match.
41. Playing XI.
42. Toss.
43. Live Scoring.
44. Match Completion.
45. Auction Management.
46. Auction Dashboard.
47. Announcement Management.
48. Reports.

### Master Admin Screens
49. Master Admin Login.
50. Master Admin Dashboard.
51. Organizer Management.
52. User Management.
53. Global Tournament Management.
54. Existing Administrative Tools.
55. System Reports.

### Settings
56. More.
57. User Profile where applicable.
58. Notifications.
59. Theme.
60. Language.
61. Favourite Teams.
62. Favourite Players.
63. About.
64. Help.
65. Privacy Policy.
66. Terms.
67. No Internet.
68. Loading.
69. Empty States.
70. Error States.
71. Confirmation Dialogs.

Add all additional existing screens and workflows.

Do not remove existing routes simply because they are not listed here.

All applicable screens must support the approved Dark and Light design system.

---

# PART O – GOOGLE PLAY STORE

## 56. Android Release Preparation

Application Name:

CrickPulse

Proposed package:

com.crickpulse.app

Verify package availability before finalizing.

Prepare:

- Debug APK.
- Release APK.
- Signed Android App Bundle.
- Adaptive icon.
- Play Store icon.
- Feature graphic.
- Application screenshots.
- Short description.
- Full description.
- Privacy policy.
- Data Safety information.
- Content rating information.
- App access information for reviewers where necessary.

Follow the Google Play policies and Android target SDK requirements applicable at submission time.

Keep signing keys secure.

Do not publish without owner approval.

---

# PART P – TESTING AND QUALITY ASSURANCE

## 57. Mandatory Testing

### Functional Testing
- Authentication.
- Tournament creation.
- Tournament editing.
- Team management.
- Player registration.
- Player card generation.
- Match creation.
- Match scheduling.
- Live scoring.
- Extras.
- Wickets.
- Strike rotation.
- Innings changes.
- Commentary.
- Wagon Wheel.
- Auction.
- Automatic squad assignment.
- Auction budget.
- Public score.
- LED scoreboard.

### Security Testing
- RLS.
- Role permissions.
- Unauthorized access.
- Upload signing.
- Private player information.
- Master admin access.
- Organizer tournament ownership.

### UI Testing
- Dark Theme.
- Light Theme.
- Logo.
- LIVE indicators.
- Typography.
- Cards.
- Tables.
- Navigation.
- Forms.

### Responsive Testing
- Mobile.
- Tablet.
- Laptop.
- Desktop.
- Large monitors.

### Integration Testing
- Website and database.
- Android and database.
- Live scoring and public score.
- Scoring and LED scoreboard.
- Auction and team squad.
- Push notifications.
- Realtime reconnection.

## 58. Existing Technical Debt

Reverify and resolve relevant existing audit findings:

- ESLint errors and warnings.
- TypeScript quality.
- Supabase generated types.
- Large client components.
- React effect patterns.
- Image optimization.
- Authenticated E2E coverage.
- Upload security.
- Security headers.
- SEO.
- Observability.
- Performance.

Do not ignore existing defects while implementing the redesign.

Make lint, type checking, unit tests and production builds part of the development quality gate.

Do not claim tests passed without running them.

---

# PART Q – DEVELOPMENT ROADMAP

## 59. Phase 1 – Complete Existing Repository Audit

- Inspect the complete project.
- Identify technology stack.
- Analyze Supabase.
- Analyze database.
- Inspect all modules.
- Review security.
- Review existing bugs.
- Prepare feature inventory.
- Prepare gap analysis.

**Deliverable:** Existing System Audit Report.

## 60. Phase 2 – Architecture and Implementation Planning

- Decide Android architecture.
- Define shared backend integration.
- Define repository structure.
- Identify API changes.
- Identify database impact.
- Prepare migration strategy.
- Prepare implementation roadmap.

**Deliverable:** Technical Architecture Document.

## 61. Phase 3 – Branding and Design System

- Integrate approved logo.
- Create Dark Theme.
- Create Light Theme.
- Create global design tokens.
- Create typography standards.
- Create navigation.
- Create reusable components.
- Implement red LIVE indicators.

**Deliverable:** Approved CrickPulse Design System.

## 62. Phase 4 – Website UI/UX Redesign

Redesign:

- Public home.
- Public match pages.
- Tournament pages.
- Team pages.
- Player pages.
- Auction pages.
- Organizer dashboard.
- Master admin dashboard.

Maintain all existing backend integrations.

**Deliverable:** Complete Responsive Website Redesign.

## 63. Phase 5 – Android Foundation

- Create Android project.
- Configure branding.
- Implement navigation.
- Implement themes.
- Implement authentication.
- Connect shared backend.
- Create splash screen.

**Deliverable:** Android Foundation.

## 64. Phase 6 – Android Public Modules

- Home.
- Live scores.
- Scorecards.
- Tournaments.
- Points table.
- Teams.
- Players.
- Announcements.
- Public auction.

**Deliverable:** Public Android Application.

## 65. Phase 7 – Android Organizer Modules

- Organizer login.
- Dashboard.
- Tournament management.
- Player management.
- Match management.
- Live scoring.
- Auction management.

**Deliverable:** Organizer Android Application.

## 66. Phase 8 – Advanced Cricket Modules

- Live commentary.
- Wagon Wheel.
- Auction synchronization.
- LED scoreboard.
- Realtime improvements.
- Notifications.

**Deliverable:** Integrated Cricket Features.

## 67. Phase 9 – Quality Assurance

- Functional tests.
- Security tests.
- Cricket calculation tests.
- Realtime tests.
- Responsive tests.
- Android tests.
- Performance tests.
- Accessibility tests.

**Deliverable:** QA Report.

## 68. Phase 10 – Production and Play Store Preparation

- Staging verification.
- Website production readiness.
- Android release build.
- Signed AAB.
- Play Store assets.
- Privacy documentation.
- Owner approval.

**Deliverable:** Production-ready CrickPulse Ecosystem.

---

# PART R – DOCUMENTATION

## 69. Required Documentation

Maintain:

- AGENTS.md
- README.md
- docs/BRD.md
- docs/ARCHITECTURE.md
- docs/DESIGN_SYSTEM.md
- docs/FEATURE_INVENTORY.md
- docs/SCREEN_INVENTORY.md
- docs/API_INTEGRATION.md
- docs/DATABASE_IMPACT.md
- docs/IMPLEMENTATION_PLAN.md
- docs/SECURITY.md
- docs/TESTING_REPORT.md
- docs/ANDROID_BUILD_GUIDE.md
- docs/PLAY_STORE_CHECKLIST.md
- docs/CHANGELOG.md

Document every major architectural decision.

Keep implementation progress updated.

---

# PART S – CODEX MASTER EXECUTION INSTRUCTIONS

## 70. Development Role

Act as:

- Senior Software Architect.
- Senior Full-Stack Developer.
- Senior Next.js Developer.
- Android Application Developer.
- UI/UX Designer.
- Supabase Database Architect.
- Cricket Scoring Specialist.
- Security Engineer.
- QA Engineer.

You are responsible for improving the existing CrickPulse ecosystem, not creating a separate disconnected application.

## 71. Mandatory Development Rules

1. Inspect before modifying.
2. Understand existing functionality before replacing it.
3. Preserve working business logic.
4. Reuse existing components where appropriate.
5. Build reusable components.
6. Use maintainable TypeScript.
7. Avoid unnecessary dependencies.
8. Follow the approved branding.
9. Follow the approved UI reference images.
10. Keep both themes consistent.
11. Keep LIVE indicators red.
12. Make every screen responsive.
13. Preserve existing authentication.
14. Preserve Master Admin permissions.
15. Preserve existing Supabase architecture.
16. Avoid duplicate database tables.
17. Protect production data.
18. Never expose secrets.
19. Test each phase.
20. Maintain documentation.

## 72. Mandatory Visual Quality Rule

Do not consider the UI complete merely because the page renders.

Compare actual implementation screenshots against the approved reference images.

Review:

- Logo placement.
- Background colours.
- Card styles.
- Spacing.
- Typography.
- Icons.
- Navigation.
- Match layouts.
- Scorecard presentation.
- Tournament banners.
- Player profiles.
- Dark Theme.
- Light Theme.

Review at mobile, tablet and desktop widths.

Fix visual inconsistencies before moving to the next major screen group.

## 73. Production Safety Rules

Do not:

- Delete existing production data.
- Reset player registrations.
- Change cricket rules without approval.
- Break existing API endpoints.
- Replace existing backend services unnecessarily.
- Expose secrets.
- Deploy directly to production without approval.
- Run destructive database operations.
- Change production authentication configuration without approval.

Use development and staging environments.

Prepare rollback plans.

Ask for owner approval before destructive or high-risk operations.

## 74. Phase Completion Reports

After each phase provide:

1. What was completed.
2. What was modified.
3. Files changed.
4. Database changes.
5. API changes.
6. Tests executed.
7. Actual test results.
8. Known issues.
9. Remaining tasks.
10. Next phase.

Do not report incomplete work as completed.

---

# PART T – FIRST CODEX TASK

## 75. IMPORTANT: DO NOT START CODING IMMEDIATELY

Your first responsibility is to inspect the existing CrickPulse repository.

Do not immediately redesign the entire website.

Do not immediately create the Android project.

Do not change database structures.

First provide a complete audit report.

### Required First Response

Provide:

1. Existing technology stack.
2. Current application architecture.
3. Existing website routes.
4. Existing screen inventory.
5. Existing database architecture.
6. Existing Supabase integration.
7. Existing authentication and role structure.
8. Existing tournament functionality.
9. Existing live scoring architecture.
10. Existing ball_by_ball implementation.
11. Existing commentary functionality.
12. Existing Wagon Wheel implementation.
13. Existing Player Auction.
14. Existing auction budget configuration.
15. Existing public live score.
16. Existing LED scoreboard capabilities.
17. Existing responsive UI condition.
18. Existing branding assets.
19. Existing technical debt.
20. Existing security issues.
21. Existing performance issues.
22. Website redesign plan.
23. Approved branding implementation plan.
24. Dark and Light Theme architecture.
25. Recommended Android framework.
26. Android and website integration architecture.
27. Database and API impact assessment.
28. Development roadmap.
29. Testing strategy.
30. Estimated implementation complexity.

### Classify Every Feature

Clearly identify:

- Already working.
- Needs redesign.
- Needs improvement.
- Partially implemented.
- Missing.
- Requires owner approval.

### After the Audit

Prepare the complete implementation plan.

Present the plan for owner approval.

Wait for approval before starting implementation.

After approval, proceed phase by phase.

---

# FINAL ACCEPTANCE CRITERIA

## 76. Project Completion Requirements

The project will be considered complete only when:

### Website
- Complete UI/UX redesign implemented.
- Approved logo applied.
- Dark Theme implemented.
- Light Theme implemented.
- All LIVE indicators red.
- All existing routes preserved or migrated correctly.
- Responsive across supported devices.
- Existing business functionality verified.

### Android
- Android application built.
- Approved branding applied.
- All main modules implemented.
- Shared backend integration verified.
- Live scores synchronized.
- Push notifications tested.
- Responsive mobile interface.
- Release APK generated.
- Signed AAB generation verified.

### Cricket Features
- Tournament management working.
- Player registration working.
- Team management working.
- Match management working.
- Live scoring accurate.
- Commentary synchronized.
- Wagon Wheel working.
- Auction transactions accurate.
- Automatic squad assignment working.
- Public live score working.
- LED scoreboard working.

### Administration
- Organizer permissions verified.
- Master Admin permissions verified.
- Scorer permissions verified where applicable.
- Unauthorized access blocked.

### Quality
- No critical security defects.
- No critical scoring defects.
- No critical data-loss defects.
- No critical responsive defects.
- Required tests passing.
- Documentation completed.
- Owner approval obtained.

---

# FINAL PROJECT GOAL

Transform CrickPulse into a premium, reliable, secure and scalable cricket tournament management ecosystem.

The final platform must include:

**1. A completely redesigned CrickPulse website.**

**2. A professional Android mobile application.**

**3. A real-time Ground TV / LED scoreboard.**

**4. Complete tournament and organizer management.**

**5. Accurate live cricket scoring, commentary and statistics.**

**6. Professional player auction management.**

**7. A unified approved CrickPulse brand identity.**

**8. Premium Dark Navy + Electric Blue Dark Theme.**

**9. Matching Light Theme.**

**10. Fully responsive experiences across all supported devices.**

All platforms must share the same verified backend and business logic.

Preserve the existing system's strengths while improving the overall design, usability, reliability, security and performance.

**CRICKPULSE**

**Every Ball. Every Moment. One Pulse.**
