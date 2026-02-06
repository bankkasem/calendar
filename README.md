# Calendar

A Next.js calendar application with internationalization support.

## Tech Stack

- **Framework**: Next.js 16.1.6 (App Router)
- **React**: 19.2.3
- **Styling**: Tailwind CSS 4.x
- **Linting**: Biome 2.2.0
- **Package Manager**: Bun
- **i18n**: next-intl

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) installed

### Development

```bash
# Install dependencies
bun install

# Start development server
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build & Production

```bash
# Production build
bun run build

# Start production server
bun run start
```

### Code Quality

```bash
# Run linter
bun run lint

# Format code
bun run format

# Type check
bunx tsc --noEmit
```

## Project Structure

```
src/
├── app/[locale]/     # Next.js App Router with i18n
│   ├── layout.tsx    # Root layout
│   └── page.tsx      # Home page
├── components/       # React components
│   ├── calendar-header.tsx
│   ├── calendar-grid.tsx
│   └── calendar-day.tsx
├── i18n/            # Internationalization config
│   ├── navigation.ts
│   ├── request.ts
│   └── routing.ts
├── lib/             # Utilities
│   └── holidays.ts
├── data/            # Data files
│   └── holidays.ts
└── middleware.ts    # Next.js middleware
```

## Features

- Calendar grid with month view
- Holiday support
- Internationalization (i18n)
- Dark mode support
- Responsive design

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Biome Documentation](https://biomejs.dev/guides/)
- [next-intl Documentation](https://next-intl.dev/)

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
