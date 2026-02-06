# AGENTS.md - Coding Guidelines for AI Agents

## Build / Lint / Test Commands

```bash
# Development server (use bun)
bun run dev

# Production build
bun run build

# Start production server
bun run start

# Lint check (Biome)
bun run lint

# Format code (Biome)
bun run format

# Type check (TypeScript)
bunx tsc --noEmit
```

**Note**: This project uses Bun as the package manager. Use `bun` instead of `npm/yarn/pnpm`.

## Code Style Guidelines

### Biome Configuration (biome.json)
- **Formatter**: 2-space indentation, spaces (not tabs)
- **Linter**: Enabled with Next.js and React recommended rules
- **Imports**: Auto-organized by Biome (no manual sorting needed)
- **Unknown at-rules**: Allowed (for Tailwind v4)

### TypeScript
- **Target**: ES2017
- **Strict mode**: Enabled
- **Module**: ESNext with bundler resolution
- **JSX**: react-jsx transform
- **Path alias**: `@/*` maps to `./src/*`

### Naming Conventions
- **Components**: PascalCase (e.g., `MyComponent.tsx`)
- **Functions/Variables**: camelCase
- **Constants**: UPPER_SNAKE_CASE for true constants
- **Types/Interfaces**: PascalCase with descriptive names
- **Files**: kebab-case for utilities, PascalCase for components

### Import Order
Biome automatically organizes imports. When writing imports:
1. External dependencies (React, Next.js)
2. Internal absolute imports (`@/components`)
3. Relative imports (`./utils`)
4. Type imports should use `import type`

### Formatting Rules
- **Quotes**: Double quotes for strings
- **Semicolons**: Always use semicolons
- **Trailing commas**: Use trailing commas in multi-line objects/arrays
- **Line width**: Default Biome settings

### React & Next.js Patterns
- Use App Router (`src/app/` directory)
- Server Components by default
- Add `'use client'` directive only when needed (hooks, browser APIs)
- Use Next.js built-in components: `Image`, `Link`, `Script`
- Font optimization via `next/font/google`

### Tailwind CSS v4
- Import: `@import "tailwindcss"` in globals.css
- Theme config: Use `@theme inline` for CSS variables
- Dark mode: `prefers-color-scheme` media query
- Class naming: Follow existing utility-first patterns

### Error Handling
- Prefer explicit error types over `any`
- Use TypeScript's strict null checks
- Handle async errors with try/catch
- Use Next.js error boundaries for component errors

## Project Structure

```
src/
├── app/              # Next.js App Router
│   ├── layout.tsx    # Root layout
│   ├── page.tsx      # Home page
│   └── globals.css   # Global styles
└── [components/]     # Shared components (create as needed)
```

## Package Manager

**Always use Bun**:
- `bun install <package>`
- `bun remove <package>`
- `bun run <script>`

## Dependencies

- **Next.js**: 16.1.6
- **React**: 19.2.3
- **TypeScript**: 5.x
- **Tailwind CSS**: 4.x
- **Biome**: 2.2.0 (linting/formatting)

## Testing

**No test framework configured yet**. If adding tests:
- Consider Vitest or Jest for unit tests
- Consider Playwright for E2E tests
- Add test scripts to package.json
- Follow existing naming conventions

## Git

- Follow existing commit message style
- Ensure `bun run lint` passes before committing
- Run `bun run build` to verify no build errors

## Reminders

- Never commit secrets or API keys
- Use `@/` path alias for imports from `src/`
- Keep components pure when possible
- Leverage React Server Components for data fetching
- Always check dark mode styles when using Tailwind
