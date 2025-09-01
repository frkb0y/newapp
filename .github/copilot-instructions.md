# Copilot Instructions for AI Coding Agents

## Project Overview
This is an Expo React Native app using file-based routing. The main app code is in the `app/` directory, with shared components in `components/`, assets in `assets/`, and configuration/scripts at the root.

## Architecture & Key Patterns
- **File-based Routing:** Pages and layouts are defined in `app/` and subfolders. Each `.tsx` file represents a route or layout. Example: `app/(tabs)/explore.tsx` is a tab route.
- **Components:** Shared UI components are in `components/`, with platform-specific variants in `components/ui/` (e.g., `IconSymbol.ios.tsx`).
- **Theming:** Theming logic is in `hooks/` and `constants/Colors.ts`. Use `useThemeColor` and `ThemedText`/`ThemedView` for consistent styling.
- **Assets:** Images and fonts are in `assets/`. Reference them using Expo's asset system.
- **Scripts:** Project reset script is in `scripts/reset-project.js`. Run `npm run reset-project` to start fresh.

## Developer Workflows
- **Install dependencies:** `npm install`
- **Start development server:** `npx expo start`
- **Reset project:** `npm run reset-project` (moves starter code to `app-example/` and creates a blank `app/`)
- **Linting:** Uses ESLint config in `eslint.config.js`. Run `npx eslint .` to check code style.
- **TypeScript:** Configured via `tsconfig.json`. All code should be written in TypeScript (`.ts`/`.tsx`).

## Conventions & Patterns
- **Routing:** Use folders and filenames to define navigation structure. Layouts use `_layout.tsx`.
- **Platform-specific code:** Use `.ios.tsx`/`.tsx` file extensions for iOS-specific components.
- **Theming:** Always use theme hooks/components for colors and styles.
- **Component organization:** Place reusable UI in `components/`, and keep platform variants in `components/ui/`.

## Integration Points
- **Expo:** All builds, assets, and navigation use Expo conventions. See [Expo docs](https://docs.expo.dev/).
- **External dependencies:** Managed via `package.json`. Use `npm install <package>` to add new dependencies.

## Example Patterns
- To add a new tab, create a `.tsx` file in `app/(tabs)/` and update `_layout.tsx` as needed.
- To add a new theme color, update `constants/Colors.ts` and use `useThemeColor` in components.
- For platform-specific UI, create both `Component.tsx` and `Component.ios.tsx` in `components/ui/`.

## Key Files & Directories
- `app/` - Main app routes/layouts
- `components/` - Shared and platform-specific UI
- `assets/` - Images and fonts
- `hooks/` - Custom hooks for theming and color schemes
- `constants/Colors.ts` - Theme color definitions
- `scripts/reset-project.js` - Project reset script

---
If any conventions or workflows are unclear, please ask for clarification or provide feedback to improve these instructions.
