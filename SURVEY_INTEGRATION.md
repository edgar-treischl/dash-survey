# LimeSurvey Integration - Minimal POC

## Overview
This is a minimal proof-of-concept (POC) React Micro Frontend that demonstrates embedding LimeSurvey into a Vite + Module Federation app.

## What's Built

### Landing Page
- Clean, professional header with "Feedback Survey" title
- Survey URL displayed for transparency: `https://165.22.158.129/index.php/447774?newtest=Y`

### Survey Embedding
- LimeSurvey embedded via iframe with full responsive support
- Light gray background with subtle styling
- Clean typography and spacing

### Architecture
- React component (`App.tsx`) exported via Module Federation as `./App`
- Shared dependencies: React and React-DOM
- Responsive design for mobile, tablet, and desktop

## Running the App

**Development**:
```bash
yarn dev
```
Runs on http://localhost:5175/react-mfe-template/ with hot module replacement

**Production Build**:
```bash
yarn build
```
Creates optimized build in `dist/` with Module Federation remoteEntry.js

**Preview Build**:
```bash
yarn preview
```
Serves production build locally for testing

## Module Federation
- **Exposed Component**: `./App` (from `src/App.tsx`)
- **Port**: 5174 (dev & preview)
- **Base Path**: `/react-mfe-template/`
- **Shared Libs**: React, React-DOM
- **Remote Entry**: `dist/assets/remoteEntry.js` (auto-generated)

## Key Files
- `src/App.tsx` - Main component with iframe embedding
- `src/App.css` - Clean professional styling
- `vite.config.ts` - Module Federation + Vite config
- `.github/copilot-instructions.md` - Developer guide

## Next Steps (Optional)
- Add error handling for iframe loading failures
- Implement survey completion detection/callbacks
- Add authentication/session management if needed
- Customize styling to match host app design system
