# Beitragen zu bewerbi.tn (Expo Mobile)

Vielen Dank fürs Beitragen!

## Erste Schritte

1. Repo forken und klonen
2. Node 20+ und Expo CLI installieren (`npm i -g expo`)
3. Abhängigkeiten installieren:
   ```bash
   npm install
   ```
4. Supabase-Projekt anlegen, `supabase-schema.sql` ausführen, `.env` befüllen:
   ```bash
   cp .env.example .env
   ```
5. Dev-Server starten:
   ```bash
   npm run start
   ```

## Branch-Naming

- `feat/<kurz>` — neues Feature
- `fix/<kurz>` — Bug-Fix
- `refactor/<kurz>` — Refactoring ohne Verhaltensänderung
- `docs/<kurz>` — nur Doku
- `chore/<kurz>` — Tooling, CI, Deps
- `data/<kurz>` — Supabase-Schema-Änderungen

## Commit-Messages

[Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <kurze Zusammenfassung>
```

Erlaubte Scopes: `applicant`, `employer`, `admin`, `auth`, `chat`, `i18n`, `schema`, `ui`, `infra`.

Beispiele:

- `feat(applicant): add job filter by salary range`
- `fix(auth): handle expired Supabase refresh token`
- `data(schema): add `salary_currency` column to jobs`

## Code-Standards

- **TypeScript strict** — alle neuen Files mit Typen
- **expo-router** für Navigation — kein React Navigation pur
- **NativeWind utility-first** — Inline-Styles nur für dynamische Werte
- **Zustand** für globalen State — kein React Context für persistente Daten
- **react-hook-form + zod** für Formulare — keine controlled inputs manuell
- **Supabase RLS-Policies** sind verpflichtend für neue Tabellen
- **i18next** — keine hardcoded UI-Strings

## Supabase-Schema-Änderungen

1. SQL in `supabase-schema.sql` ergänzen (am Ende, nicht in der Mitte einfügen)
2. RLS-Policy für die neue Tabelle definieren — **never disable RLS in prod**
3. Lokal gegen frisches Supabase-Projekt testen
4. Im PR-Body die Migration dokumentieren (kein automatisches Migrations-System)

## Localization

UI-Strings landen in `src/i18n/<lang>.json`:

- `de.json` (Master)
- `ar.json` (RTL)
- `fr.json`

Nach dem Hinzufügen via `t('namespace.key')` im Code verwenden.

## Testing

Aktuell keine automatisierten Tests. Vor einem PR manuell prüfen:

- [ ] iOS Simulator (oder Web-Build) — funktioniert das Feature?
- [ ] Android Emulator
- [ ] Web-Build (`npm run web`) für Smoke-Test
- [ ] Hell- und Dunkelmodus
- [ ] Alle 3 Sprachen (DE/AR/FR), AR auf RTL-Layout achten
- [ ] Slow-Network simulieren (DevTools → Network throttling)

## Pull-Request-Checkliste

- [ ] TypeScript-Build ist sauber (`tsc --noEmit`)
- [ ] Manuelle Tests durchlaufen (s. o.)
- [ ] Bei UI-Änderungen: alle 3 Locales geprüft
- [ ] Bei Schema-Änderungen: RLS-Policy und Migrations-Beschreibung im PR
- [ ] `CHANGELOG.md` unter `## [Unreleased]` aktualisiert
- [ ] Keine `console.log()` in committed Code
- [ ] Keine API-Secrets im Code — alles in `.env`

## EAS Build

Production-Builds laufen über EAS:

```bash
npx eas build --platform ios --profile production
npx eas build --platform android --profile production
```

EAS-Config liegt in `eas.json` (wenn vorhanden); Secrets via `eas secret:create`.

## Sicherheit

Sicherheitsprobleme bitte **nicht** öffentlich melden — siehe [SECURITY.md](SECURITY.md).

## Lizenz

Beiträge werden unter der Projekt-Lizenz veröffentlicht.
