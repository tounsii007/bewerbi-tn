# bewerbi.tn — Expo Mobile App

> Deine Brücke nach Deutschland. Die mobile App für tunesische Fachkräfte, die in Deutschland arbeiten, studieren oder eine Ausbildung beginnen möchten — gebaut mit Expo + React Native + Supabase.

[![Expo](https://img.shields.io/badge/Expo-54-000020?logo=expo)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React_Native-0.81-61DAFB?logo=react)](https://reactnative.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Backend-Supabase-3FCF8E?logo=supabase)](https://supabase.com)
[![NativeWind](https://img.shields.io/badge/Styling-NativeWind%204-06B6D4)](https://www.nativewind.dev)

---

## Was ist bewerbi.tn?

Die App verbindet **Bewerber:innen**, **Arbeitgeber** und ein **Admin-Team** in einem einzigen mobilen Workflow:

- Stellen, Ausbildungen, Studiengänge, Sprachkurse durchsuchen und filtern
- Profile, Lebensläufe und Dokumente verwalten
- Bewerbungen einreichen und in Echtzeit verfolgen
- Direkt mit Arbeitgebern chatten
- Arbeitgeber posten Stellen und reviewen Kandidat:innen

## Tech-Stack

| Bereich   | Technologie                                         |
| --------- | --------------------------------------------------- |
| Framework | Expo SDK 54, React Native 0.81, React 19            |
| Sprache   | TypeScript 5.9                                      |
| Routing   | expo-router 6 (file-based)                          |
| Styling   | NativeWind 4 + Tailwind 3                           |
| State     | Zustand 5                                           |
| Backend   | Supabase (Auth + Postgres + Storage)                |
| Formulare | react-hook-form + zod                               |
| i18n      | i18next + react-i18next + expo-localization         |
| Animation | react-native-reanimated 4, lottie-react-native      |
| Icons     | lucide-react-native                                 |
| Media     | expo-image, expo-image-picker, expo-document-picker |

## Architektur

### Route Groups (`app/`)

File-based Routing via expo-router mit klar getrennten Bereichen:

```
app/
├── _layout.tsx           # Root: Auth gate, providers, theme
├── index.tsx             # Splash / Redirect
├── (auth)/               # Login, Register, Reset Password
├── (applicant)/          # Bewerber-UI: Jobs, Profile, Applications, Chat
├── (employer)/           # Arbeitgeber-UI: Post-Job, Candidates
├── (admin)/              # Admin-Dashboard
└── company/              # Company-Profile-Seiten
```

### Shared (`src/`)

```
src/
├── components/   # Wiederverwendbare UI-Komponenten
├── hooks/        # Custom React Hooks
├── i18n/         # Sprachdateien und Initialisierung
├── lib/          # Supabase-Client, API-Helper
├── stores/       # Zustand-Stores (auth, profile, …)
└── types/        # TypeScript-Typen, geteilt mit Backend
```

## Datenschema (Supabase)

Tabellen liegen vollständig versioniert in [`supabase-schema.sql`](supabase-schema.sql) — Run in Supabase SQL Editor zum Initialisieren:

- `profiles` — User-Rolle (applicant/employer/admin), Stammdaten
- `education` — Bildungsabschlüsse pro Profil
- `experience` — Berufserfahrung
- `languages` — Sprachkenntnisse + Niveau
- `jobs` — Stellenanzeigen
- `applications` — Bewerbungen mit Status-Tracking
- `messages` — Chat-Nachrichten Bewerber ↔ Arbeitgeber
- Row-Level Security (RLS) Policies pro Tabelle

## Setup

### Voraussetzungen

- Node.js 20+
- pnpm oder npm
- Expo CLI: `npm i -g expo`
- iOS Simulator (Mac) oder Android Emulator
- Ein Supabase-Projekt (kostenlos auf supabase.com)

### Konfiguration

1. Repo klonen und Abhängigkeiten installieren:

   ```bash
   git clone https://github.com/tounsii007/bewerbi-tn.git
   cd bewerbi-tn
   npm install
   ```

2. Supabase-Projekt anlegen und `supabase-schema.sql` ausführen.

3. `.env.example` zu `.env` kopieren und Werte setzen:
   ```bash
   cp .env.example .env
   ```
   Mindestens benötigt:
   - `EXPO_PUBLIC_SUPABASE_URL`
   - `EXPO_PUBLIC_SUPABASE_ANON_KEY`

### Starten

```bash
npm run start         # Expo Dev Server (mit QR-Code für Expo Go)
npm run ios           # iOS Simulator
npm run android       # Android Emulator
npm run web           # Web-Build (RN Web)
```

### Build (Produktion)

EAS Build für Store-Submissions:

```bash
npx eas build --platform ios
npx eas build --platform android
```

## i18n

Vollständig in **Deutsch (de)**, **Arabisch (ar, RTL)** und **Französisch (fr)** lokalisiert. Übersetzungen liegen in `src/i18n/` als JSON.

## Sicherheit

- Supabase Auth mit JWT
- Row-Level Security in Postgres (RLS-Policies)
- Sensitive Daten ausschließlich in `.env` (gitignored)

Sicherheitslücke gefunden? Bitte nicht öffentlich melden — siehe [SECURITY.md](SECURITY.md).

## Roadmap

- [ ] Push-Notifications via Expo Push Service
- [ ] Biometrische Sperre (Face ID / Touch ID)
- [ ] OAuth Provider (Google, Apple)
- [ ] Offline-Sync für gespeicherte Stellen
- [ ] Apple Sign-In für iOS
- [ ] In-App-Updates über expo-updates

## Verwandte Repos

- **bewerbi-tn-backend** — Spring Boot Microservices (alternative zu Supabase für Self-Hosting)
- **bewerbi-tn-web** — Next.js Web-Frontend
- **bewerbi_tn_flutter** — Native Flutter-Variante
- **bewerbi-tn-suite** — Monorepo-Variante mit allem zusammen

## Lizenz

© 2026 Ridha Abderrahmen. Alle Rechte vorbehalten.
