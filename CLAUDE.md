# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

This project uses **Bun** as the package manager and runtime.

```bash
# Development
bun install           # Install dependencies
bun run dev          # Start dev server at http://localhost:3000
bun run build        # Production build
bun run start        # Start production server

# Code Quality
bun run lint         # Run Biome linter
bun run format       # Format code with Biome
bunx tsc --noEmit    # Type check without emitting files
```

## Architecture Overview

### Next.js App Router with i18n

The application uses Next.js 16 App Router with **next-intl** for internationalization:

- **Supported locales**: English (`en`) and Thai (`th`)
- **Default locale**: `en`
- **Routing pattern**: `/[locale]/` - all pages are nested under a locale parameter
- **Middleware**: `src/middleware.ts` handles locale routing and redirects
- **Message loading**: Messages are dynamically imported from `src/messages/{locale}.json` via `src/i18n/request.ts`
- **Layout**: `src/app/[locale]/layout.tsx` loads appropriate fonts (Geist for English, Noto Sans Thai for Thai) and wraps content in `NextIntlClientProvider`

Configuration files:
- `src/i18n/routing.ts` - defines supported locales
- `src/i18n/request.ts` - handles message loading
- `src/i18n/navigation.ts` - provides i18n-aware navigation utilities

### Holiday System

The calendar implements Thai holidays using a dual-data approach:

**Fixed holidays** (`src/data/holidays.ts`):
- Stored in `fixedHolidayKeys` as MM-DD to translation key mapping
- Examples: New Year, Chakri Day, King's Birthday, etc.

**Lunar-based Buddhist holidays**:
- Pre-calculated dates stored in `buddhistHolidayDates` (2020-2030)
- Includes: Makha Bucha, Visakha Bucha, Asalha Bucha, Buddhist Lent
- New years require updating this data

**Holiday generation** (`src/lib/holidays.ts`):
- `generateHolidayKeys(year)` creates a map of YYYY-MM-DD to holiday info
- Automatically handles **observed holidays**: When a fixed holiday falls on Saturday/Sunday, it's observed on the following Monday
- Songkran (April 13-15) is hardcoded as it spans multiple days
- Returns `{ key: string, observed?: boolean }` for each holiday date

### Translation Files

Translation keys in `src/messages/{locale}.json` follow this structure:

```json
{
  "months": { "january": "...", ... },
  "days": { "sun": "...", ... },
  "holidays": { "newYear": "...", ... },
  "ui": { "today": "...", ... }
}
```

Holiday keys from `src/data/holidays.ts` must match translation keys in `holidays.*`.

### Code Quality Tools

This project uses **Biome** (not ESLint/Prettier):

- Configuration in `biome.json`
- Domains enabled: `next`, `react`
- Auto-organizes imports
- Indentation: 2 spaces
- Ignores `node_modules`, `.next`, `dist`, `build`

## Key Patterns

### Component Structure

Calendar is broken into three main components:
- `CalendarHeader` - Month/year display with navigation
- `CalendarGrid` - Grid layout with day headers
- `CalendarDay` - Individual day cell with holiday rendering

### Holiday Usage

```typescript
import { generateHolidayKeys } from "@/lib/holidays";

const holidayKeys = useMemo(() => generateHolidayKeys(year), [year]);
// Returns: { "2025-01-01": { key: "newYear" }, ... }
```

Components receive holiday keys and use `useTranslations("holidays")` to render localized names.
