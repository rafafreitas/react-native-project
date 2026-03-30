# Training project: injected defects and sample prompts

This document describes **intentional** issues in the codebase for AI-assisted debugging exercises. It is **not** a production bug list.

---

## Compile-time and tooling errors

Problems that surface during `tsc`, Metro bundling, or Jest before the app runs correctly.

| ID | Area | Symptom | Where to look |
|----|------|---------|----------------|
| **C1** | Module resolution | `Cannot find module '@src/componentss'` (TypeScript). Jest: `Cannot find module ... componentss`. Metro fails to resolve the import. | `src/modules/Auth/components/LoginForm/index.tsx` — import path for `Button` / `Input` |

### Sample prompts (English)

- *"The project fails TypeScript check with an error about a missing module. Find the wrong import and fix it."*
- *"Jest fails when loading the app tree because a module cannot be resolved. Trace the require stack and correct the path."*
- *"Metro bundler reports it cannot resolve `@src/componentss`. What should this import be?"*

---

## Behavior, runtime, and native configuration errors

Problems that appear when running the app, interacting with the UI, or in native / store configuration. The app may still compile after **C1** is fixed.

| ID | Area | Symptom | Where to look |
|----|------|---------|----------------|
| **B1** | iOS / Face ID | Face ID may not work as expected; App Store review can reject the build if biometric APIs are used without usage text. | `ios/MobileApp/Info.plist` — missing `NSFaceIDUsageDescription` |
| **B2** | React Navigation | Tapping **Continue** on Welcome does not navigate to auth (wrong stack name in `reset`). Possible console error about unhandled navigation action. | `src/modules/Welcome/screens/Welcome/index.tsx` — `replace(...)` argument |
| **B3** | i18next | Subtitle under the hero greeting shows the raw key (e.g. `heroSubMissingKey`) instead of translated text. | `src/modules/Home/screens/Home/index.tsx` — `t('...')` and `src/locales/.../home.json` |
| **B4** | Redux Persist | Language/theme (`config`) persists, but **auth/session does not** after killing and reopening the app. | `src/store/index.ts` — `persistConfig.whitelist` |
| **B5** | Login UI | Tapping the primary login **Continue** button does nothing (handler not wired). | `src/modules/Auth/components/LoginForm/index.tsx` — `Button` `onPress` |
| **B6** | React Hook Form + Yup | Yup schema includes `email` (no matching `Controller`) while inputs use `username` and `password`; validation/errors do not align with visible fields (relevant once **B5** / **C1** are fixed). | Same file — `Yup.object({ ... })` vs `Controller` `name` |
| **B7** | `useEffect` dependencies | Effect that should navigate to Home when logged in omits `isFocused`; edge cases when focus changes. | `LoginForm` — dependency array of the `replace('HomeStack')` effect |
| **B8** | Typography | Hint title uses a non-linked `fontFamily`; device falls back to system font (subtle). | `Home` screen styles — `TrainingMissingFont` |
| **B9** | Layout / stacking | Hero header paints **over** the overlapping profile card (`zIndex` on `hero` higher than `bodySafe`), so the top of the card (avatar / name) is partially hidden or hard to tap. | `Home` screen — `styles.hero` vs `styles.bodySafe` (`zIndex`) |

### Sample prompts (English)

- *"Face ID fails on iOS. Check native privacy strings in Info.plist."*
- *"Continue on the welcome screen does nothing. Inspect navigation and root stack route names."*
- *"On Home, one label shows `heroSubMissingKey`. Fix i18n keys and JSON resources."*
- *"After closing the app completely, the user is logged out but language is remembered. Why?"*
- *"The login submit button has no effect. Trace from the button to the form submit handler."*
- *"Login form validation does not match the fields on screen. Align Yup schema with react-hook-form field names."*
- *"After login, navigation to Home is flaky when switching tabs or focus. Review useEffect dependencies."*
- *"On Home, the colored header overlaps the profile card and part of the content is covered. Fix the layout stacking (z-index / order)."*
- *"On Home, the hint title uses a custom font that was never linked to the project. Remove it or register the font correctly."*

---

## Quick mapping (plan → IDs)

| Training theme | ID |
|----------------|-----|
| Missing Face ID usage description | B1 |
| Wrong navigation route name | B2 |
| Broken import / alias | **C1** |
| Wrong or missing i18n key | B3 |
| Redux Persist whitelist | B4 |
| Login button does nothing | B5 |
| Yup vs form field mismatch | B6 |
| Hook dependency issues | B7 |
| Missing / wrong font | B8 |
| Broken layout / z-index stacking | B9 |

---

## Trainer note

Keep an internal answer key (file + exact change) to grade AI or human solutions. Fix **C1** first if you want TypeScript, tests, and Metro to pass before debugging runtime-only issues.
