# Agent Guidelines for temperament-app

## Project Overview

- **Stack**: Vite + React 19 + TypeScript + Tailwind CSS v4
- **Language**: TypeScript (strict mode enabled)
- **Linting**: ESLint with TypeScript support

## Commands

### Development
```bash
bun run dev          # Start dev server
bun run build        # Type-check and build for production
bun run preview      # Preview production build
```

### Linting
```bash
bun run lint         # Run ESLint on all files
bun run lint --fix   # Auto-fix linting issues
```

### Testing
- **No test framework configured yet**. To add tests, install Vitest:
  ```bash
  bun add -D vitest @testing-library/react @testing-library/jest-dom jsdom
  ```
  Then add to package.json:
  ```json
  "test": "vitest",
  "test:run": "vitest run"
  ```
  Run a single test file: `bun run test run src/components/Button.test.tsx`

## Code Style Guidelines

### TypeScript
- **Strict mode** is enabled in tsconfig.app.json - no implicit `any`
- Use explicit type annotations for function parameters and return types
- Use `interface` for object shapes, `type` for unions/intersections
- Prefer `Record<K, V>` over `{ [key: string]: V }`
- Use `as const` for literal object types when appropriate

### Imports
- Use explicit extensions for local imports (e.g., `./App.tsx`)
- Group imports: external libraries → internal components/utilities → styles
- Use path aliases if configured (none currently)

### Naming Conventions
- **Components**: PascalCase (e.g., `Button.tsx`, `UserProfile.tsx`)
- **Functions/variables**: camelCase
- **Constants**: UPPER_SNAKE_CASE for compile-time constants, camelCase for runtime
- **Interfaces**: PascalCase, often with `Props` suffix for component props
- **Types**: PascalCase, descriptive names

### React Patterns
- Use functional components with arrow functions or `function` declarations
- Prefer hooks (`useState`, `useEffect`, `useCallback`, `useMemo`) over class components
- Destructure props in component signatures
- Memoize expensive computations with `useMemo` / `useCallback`
- Use early returns for conditional rendering

### Error Handling
- Use try/catch for async operations
- Handle promise rejections explicitly
- Display user-friendly error messages in UI
- Consider error boundaries for component tree failures

### Styling (CSS)
- Use pure CSS in index.css with CSS variables
- Mobile-first approach with clear breakpoints
- Keep custom styles in index.css or component-specific .css files
- Use semantic class names (e.g., btn-primary over bg-blue-500)

### File Organization
```
src/
  components/     # Reusable UI components
  hooks/          # Custom React hooks
  utils/           # Helper functions
  types/          # TypeScript type definitions
  App.tsx         # Root component
  main.tsx        # Entry point
  index.css       # Global styles
```

### General
- No comments unless explaining complex business logic
- Keep files under 200 lines; split larger components
- Use meaningful variable names (avoid single letters except in loops)
- Prefer `const` over `let`; avoid `var`
- Use optional chaining (`?.`) and nullish coalescing (`??`)

## Important References

> **Nota:** Para erros recorrentes e lições aprendidas durante o desenvolvimento deste projeto, consulte `docs/APRENDIZADOS.md`. Carregue este arquivo quando encontrar bugs de lógica ou comportamento inesperado no quiz.
