# Changelog

Alle wesentlichen Änderungen an **bewerbi.tn** (Expo Mobile App) werden hier dokumentiert.

Format basiert auf [Keep a Changelog](https://keepachangelog.com/de/1.1.0/),
und das Projekt folgt [Semantic Versioning](https://semver.org/lang/de/).

## [Unreleased]

### Hinzugefügt

- Umfassende README mit Feature-Liste, Tech-Stack, Architektur, Setup
- `CHANGELOG.md` (Keep-a-Changelog)
- `CONTRIBUTING.md` mit Conventional-Commits und PR-Checkliste
- `CODE_OF_CONDUCT.md` (Contributor Covenant 2.1)

## [1.0.0]

### Hinzugefügt

- Expo SDK 54 + React Native 0.81 + React 19 Mobile App
- expo-router 6 mit file-based Routing in Route Groups:
  `(auth)` / `(applicant)` / `(employer)` / `(admin)`
- Supabase als Backend (Auth + Postgres + Storage)
- Vollständiges Datenschema in `supabase-schema.sql` mit Row-Level Security
- Bewerber:innen-Features:
  - Stellensuche mit Filtern
  - Profile + CV-Upload via expo-document-picker
  - Bewerbungs-Management
  - Chat mit Arbeitgebern
- Arbeitgeber-Features:
  - Stellen-Posting
  - Candidate Browsing
- Admin-Dashboard
- Onboarding-Flow
- TypeScript 5.9 mit `tsconfig.json` strict
- NativeWind 4 + Tailwind 3 für Styling
- Zustand 5 für State-Management
- react-hook-form + zod für typsichere Formulare
- i18next + react-i18next mit expo-localization (DE/AR/FR, RTL für AR)
- lucide-react-native Icons
- lottie-react-native für Animationen
- react-native-reanimated 4 für UI-Transitionen
- Adaptive Icons für Android, App Icon für iOS
- Bundle Identifier `tn.bewerbi.app` (iOS + Android)
- New Architecture (Fabric + TurboModules) aktiviert
- Edge-to-Edge Layout auf Android
