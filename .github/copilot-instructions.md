# Copilot Instructions for dash-survey

## Project Overview

This is a React Micro Frontend (MFE) application built with Vite and Module Federation. It demonstrates integrating a Limesurvey into a Vite-based module federation shell app. The app exports a React component via Module Federation for consumption by a host application.

## Build & Development Commands

**Start dev server** (HMR enabled):
```bash
yarn dev
```
Runs on `http://localhost:5174` with hot module replacement for `.tsx` changes.

**Build for production**:
```bash
yarn build
```
Runs TypeScript build check (`tsc -b`) then Vite build to `dist/`. Output includes `remoteEntry.js` for Module Federation.

**Check linting**:
```bash
yarn lint
```
Runs ESLint on all TypeScript/TSX files using flat config (eslint.config.js). No auto-fix by default.

**Preview production build**:
```bash
yarn preview
```
Serves the built dist folder locally on port 5174 to test production output.

## Architecture & Key Concepts

### Module Federation Setup
- **Framework**: @originjs/vite-plugin-federation
- **Exposed Component**: `./src/App.tsx` exported as `./App` in remoteEntry.js
- **Shared Dependencies**: React and React-DOM are shared between host and MFE
- **Base Path**: `/react-mfe-template/` (configured for GitHub Pages)

### File Structure
- `src/App.tsx` - Main component with LimesurveySetup content and React demo
- `src/main.tsx` - React root setup with StrictMode
- `vite.config.ts` - Vite config with react plugin and federation setup
- `eslint.config.js` - Flat config ESLint rules (no .eslintignore)

### TypeScript Configuration
- Target: ES2023, Module: ESNext with bundler moduleResolution
- Strict linting enabled: `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`
- JSX is handled by react-jsx transform (no React import needed in .tsx files)
- tsBuildInfoFile caching at `node_modules/.tmp/tsconfig.app.tsbuildinfo`

## Key Conventions

### Component Patterns
- Export components as default exports for clean Module Federation exposes
- Use functional components with React hooks (useState, etc.)
- CSS is co-located: `App.tsx` imports `App.css` in same directory
- Assets imported directly: `import heroImg from './assets/hero.png'`

### Styling
- CSS modules aren't used; plain CSS files imported in components
- Class naming: BEM-like convention (e.g., `.mfe-template__center`)
- Global styles in `src/index.css`

### Deployment
- Automatic GitHub Pages deployment on pushes to `main` branch
- Build artifacts uploaded to GitHub Pages with base path `/react-mfe-template/`
- Node 22 used in CI (see .github/workflows/deploy.yml)

### Module Federation
- Port 5174 configured for both dev server and preview
- CORS enabled on dev server
- Shared dependencies prevent duplication at runtime
