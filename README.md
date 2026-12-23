# BuilderPath

A fast, zero-friction student tracker for the 21 refreshed AWS Builder Center badges—built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS**, deployed on **AWS Amplify Free Tier ($0/month)**.

## Competition Submission
- **Event:** AWS Amplify your Ideas Competition
- **Category:** Daily Life Enhancement (`#daily-life-enhancement`)
- **Live App:** https://student-builder-tracker.amplify.app
- **Demo Video:** https://youtu.be/vs1Jbss0QZY
- **Cost to Run:** $0.00/month (AWS Amplify Free Tier + client-side `localStorage`)

## Features
- Track all 21 official AWS Builder Center badges (including the 6 newly refreshed badges with custom SVG icons)
- Instant, login-free state powered by `useSyncExternalStore` + `localStorage` (`builderpath-tracker-v3`)
- Once-a-day **Daily Builder Boost** modal (`DailyFactModal`) for mobile-friendly motivation
- `.ics` calendar export for reliable standby reminders on iOS and Android
