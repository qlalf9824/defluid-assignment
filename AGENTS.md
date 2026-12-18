# Agent guide

Implement the Defluid hiring assignment from the Figma design using React, TypeScript, and Vite.

## Project structure

| Path | Purpose |
| --- | --- |
| `index.html`, `src/main.tsx` | Provide the HTML entry point and mount the React app. |
| `src/App.tsx` | Compose the main screen. |
| `src/assets/` | Store WebP profiles and place photos, icons, and photo credits in `CREDITS.md`. |
| `src/components/newsletter/` | Render the full-width background, subscription form, and validation states. |
| `api/background.ts` | Use the named handler factory for Vite dev/preview and the default export for Vercel. |
| `.env.example` | Document the server-only UNSPLASH_ACCESS_KEY variable. |
| `src/hooks/useBackgroundImage.ts` | Preload the background before displaying and saving it. |
| `src/services/image.ts`, `src/types/image.ts` | Validate, fetch, and cache background metadata. |
| `src/utils/storage.ts` | Handle unavailable browser storage and malformed JSON. |
| `tests/` | Run `node --test` for background, email validation, place filters, and year range calculations without real credentials. |
| `src/hooks/useYearRangeSlider.ts` | Handle pointer and keyboard interactions while PlacesSection owns the selected range. |
| `src/utils/yearRange.ts` | Calculate the nearest stop, fixed endpoint, and ordered range without DOM dependencies. |
| `src/utils/validation.ts` | Derive email status on every edit. Empty input clears errors and disables submission. |
| `src/components/places/` | Keep selected filters in PlacesSection and derive the visible cards from them. |
| `src/services/place.ts` | Filter the 12 places by continent and inclusive year range. |
| `src/types/place.ts` | Share place types, continent constants, and the four fixed year stops. Only the filter accepts All. |
| `src/components/profiles/` | Initialize cards with `useState(getProfiles)` and preserve their order across renders. |
| `src/services/profile.ts` | Keep mock profiles private and return a shuffled copy from `getProfiles()`. |
| `src/types/profile.ts` | Define the shared `Profile` type for the service and UI. |
| `src/utils/shuffle.ts` | Shuffle a copy of an array using Fisher–Yates. |
| `src/styles/index.css` | Register Tailwind CSS 4 theme colors, local web fonts, and typography classes. |
| `PLAN.md` | Track design decisions, section tasks, and acceptance checks. |
| `package.json`, `package-lock.json` | Define npm scripts and dependencies and lock resolved versions. |
| `vite.config.ts`, `tsconfig*.json`, `eslint.config.js` | Configure Vite, TypeScript, and ESLint, respectively. |
| `README.md`, `AGENTS.md` | Document project setup in Korean and agent instructions in English. |

## Development rules

- Define named event handlers above the component's JSX return. Pass references such as `onSubmit={handleSubmit}` in JSX and avoid inline event callbacks.

- Start every code comment with `NOTE:` after the comment delimiter (for example, `// NOTE: ...`). Keep comments brief and explain why a design choice is necessary when the reason is unclear from the code.

- Follow the [design spec](https://recruit.dfluid.kr/spec.html) and `PLAN.md`. Build static layouts and visual states before adding behavior or network requests.
- Compose one component per section in `App.tsx`. Keep repeated elements and independently testable controls in their section folder. Move components to a shared folder only when multiple sections use the same behavior and markup.
- Reuse Tailwind theme colors and `type-*` classes from `src/styles/index.css`. Keep layout utilities in JSX. Use the same text style for an input and its placeholder.

- Follow existing naming and formatting conventions. Keep changes focused on the requested task.
- Use npm for dependency management. Update `package-lock.json` whenever dependencies change.
- Never edit or commit generated files in `node_modules/` or `dist/`.

## Git workflow

- Agree on the implementation plan with the user before each task. Share validation results and wait for explicit approval before committing.

- Work and commit directly on `main`. Do not create separate branches for this assignment.
- Make one commit per completed task. Include the implementation, related tests, and required documentation updates in the same commit.
- Split independent tasks into separate commits. Review the staged diff before committing to exclude unrelated changes.
- Use the subject format `<type>: <short summary>`. Choose the type that describes the primary purpose of the task.

| Type | Use for | Example |
| --- | --- | --- |
| `feat` | New functionality | `feat: add photo category filters` |
| `fix` | Bug fixes | `fix: prevent invalid email submissions` |
| `docs` | Documentation-only changes | `docs: clarify installation steps` |
| `refactor` | Code restructuring that preserves behavior | `refactor: extract the photo card component` |
| `chore` | Tooling and dependency maintenance | `chore: update ESLint configuration` |

## Before completing a task

- When directories or key files are added, moved, removed, or repurposed, update the project structure sections in both `README.md` and `AGENTS.md` as part of the same task.
- When setup steps or npm scripts change, check both documents and update affected instructions.
- After code or configuration changes, run `npm run lint` and `npm run build`. Report any failed or skipped checks and explain why.
- After UI changes, run `npm run dev`, compare the rendered page with the Figma design, and verify the main interactions.
