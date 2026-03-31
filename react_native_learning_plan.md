# React Native Learning Plan 🚀
### From React Web → Building a Social App (Following Bluesky Best Practices)

---

## Phase 1: Foundations (Weeks 1-2)
**Goal:** Swap your React web mental model for React Native primitives.

### Week 1 — Core Primitives
| React Web | React Native | Bluesky Example |
|---|---|---|
| `<div>` | `<View>` | Every component in `src/components/` |
| `<span>`, `<p>` | `<Text>` | [Typography.tsx](file:///Users/hieu/workplace/social-app/src/components/Typography.tsx) |
| `<img>` | `<Image>` / `expo-image` | [MediaPreview.tsx](file:///Users/hieu/workplace/social-app/src/components/MediaPreview.tsx) |
| `<button>` | `<Pressable>` | [Button.tsx](file:///Users/hieu/workplace/social-app/src/components/Button.tsx) |
| `<input>` | `<TextInput>` | `src/components/forms/` |
| CSS / className | `StyleSheet` / style objects | [atoms.ts](file:///Users/hieu/workplace/social-app/src/alf/atoms.ts) |
| `<div onClick>` | `<Pressable onPress>` | Button, Link components |

**What to build:** A simple profile card component using `View`, `Text`, `Image`, `Pressable`.

**Study these files:**
- [Button.tsx](file:///Users/hieu/workplace/social-app/src/components/Button.tsx) — The gold standard: variant props, Context for sub-components, `Pressable` with hover/press/focus states
- [Typography.tsx](file:///Users/hieu/workplace/social-app/src/components/Typography.tsx) — How to manage text styles consistently without CSS

### Week 2 — Styling & Design System (ALF Pattern)

Bluesky built a **custom design system** called `alf`. This is the React Native equivalent of CSS design tokens + utility classes.

**Architecture:**
```
src/alf/
├── tokens.ts      ← spacing, colors, radii (like CSS custom properties)
├── atoms.ts       ← atomic style objects (like Tailwind utilities)
├── themes.ts      ← light/dark theme definitions
├── fonts.ts       ← typography scale
├── breakpoints.ts ← responsive breakpoints
└── index.tsx      ← ThemeProvider + useTheme() hook
```

**Key patterns to learn:**
1. **Atomic styles** — `a.flex_row`, `a.px_lg`, `a.rounded_full` from [atoms.ts](file:///Users/hieu/workplace/social-app/src/alf/atoms.ts)
2. **Theme-aware colors** — `t.atoms.bg`, `t.palette.primary_500` via `useTheme()`
3. **Platform-specific styles** — `web({...})` and `native({...})` utility functions

**🛠 Exercise:** Replicate the ALF pattern for your own app. Create `tokens.ts`, `atoms.ts`, `themes.ts`, and a `ThemeProvider`.

> [!TIP]
> In React web, you think `className="flex gap-4 p-6"`. In React Native, you think `style={[a.flex_row, a.gap_md, a.p_lg]}`. Same concept, just objects instead of strings.

---

## Phase 2: Navigation (Weeks 3-4)
**Goal:** Master React Navigation — the "React Router" of React Native.

### Week 3 — Stack & Tab Navigators

**Key difference from web:** No URL bar. Instead, you push/pop screens onto a stack. Bottom tabs give you top-level navigation.

**Bluesky's architecture** (from [Navigation.tsx](file:///Users/hieu/workplace/social-app/src/Navigation.tsx)):
```
BottomTabNavigator                    ← 5 tabs
├── HomeTab (StackNavigator)          ← Home + all "common screens"
│   ├── Home
│   ├── Profile
│   ├── PostThread
│   └── Settings, ...
├── SearchTab (StackNavigator)
├── MessagesTab (StackNavigator)
├── NotificationsTab (StackNavigator)
└── MyProfileTab (StackNavigator)
```

**Key patterns:**
1. **Nested navigators** — Each tab has its own stack, so back gestures work per-tab
2. **Shared/common screens** — `commonScreens()` function injects the same screens into every tab stack
3. **Type-safe params** — All navigator types defined in `src/lib/routes/types.ts`
4. **Deep linking** — `LinkingOptions` configuration to open specific screens from URLs/notifications

**Study:** [Navigation.tsx](file:///Users/hieu/workplace/social-app/src/Navigation.tsx) (lines 1-790), [routes.ts](file:///Users/hieu/workplace/social-app/src/routes.ts)

**🛠 Build:** A 4-tab app (Home, Search, Notifications, Profile), each with its own stack. Add a shared "PostDetail" screen accessible from any tab.

### Week 4 — Linking, Deep Links & Auth Guards

**Bluesky patterns:**
- `requireAuth: true` option on screen definitions
- `createNativeStackNavigatorWithAuth` — custom navigator wrapper that handles auth gating
- Notification tap → parse payload → navigate to correct screen

**🛠 Build:** Add auth-gated screens and implement `expo-linking` for deep links.

---

## Phase 3: State Management (Weeks 5-6)
**Goal:** Apply your React Query knowledge to a mobile context.

### Week 5 — React Query + Data Layer

You already know React Query. Here's what's **different in mobile:**
- **Offline persistence** — queries persisted to device storage via `@tanstack/react-query-persist-client`
- **App refocus** — `refetchOnWindowFocus` becomes `AppState` changes

**Bluesky's state architecture:**
```
src/state/
├── queries/          ← React Query hooks (server state)
│   ├── post-feed.ts  ← useInfiniteQuery for feeds
│   ├── profile.ts    ← useQuery for profiles
│   └── post.ts       ← mutations + optimistic updates
├── session/          ← Auth state (custom reducer)
├── persisted/        ← AsyncStorage-persisted state (settings)
├── preferences/      ← User prefs (moderation, feed tuners)
└── shell/            ← UI shell state (modals, drawers)
```

**Study these files:**
- [post-feed.ts](file:///Users/hieu/workplace/social-app/src/state/queries/post-feed.ts) — `useInfiniteQuery` with auto-pagination, `select` for transformation, memoized page reuse
- [profile.ts](file:///Users/hieu/workplace/social-app/src/state/queries/profile.ts) — Query key patterns, optimistic cache updates
- [index.ts](file:///Users/hieu/workplace/social-app/src/state/queries/index.ts) — Stale time constants (`STALE.SECONDS_30`, `STALE.INFINITY`)

**🛠 Build:** Create `usePostFeed()` and `useProfile()` hooks backed by React Query, with pagination and cache persistence.

### Week 6 — Session & Persisted State

**Bluesky patterns:**
- **Session management** — [session/index.tsx](file:///Users/hieu/workplace/social-app/src/state/session/index.tsx) with reducer pattern, multi-account support
- **MMKV storage** — `@bsky.app/react-native-mmkv` (synchronous, much faster than AsyncStorage)
- **Persisted state** — `src/state/persisted/` stores user preferences across app restarts

**🛠 Build:** Auth flow with JWT refresh, persisted login using MMKV.

---

## Phase 4: Lists & Performance (Weeks 7-8)
**Goal:** Master virtualized lists — the most critical mobile UI skill.

### Week 7 — FlatList & Infinite Scrolling

**Why this matters:** A social feed can have thousands of posts. Without virtualization, the app would crash from memory pressure. `FlatList` only renders what's on screen.

**Key concepts:**
- `FlatList` / `FlashList` for virtualized rendering
- `onEndReached` + `onEndReachedThreshold` for infinite scroll
- `keyExtractor` and `_reactKey` patterns (see `FeedPostSlice._reactKey` in `post-feed.ts`)
- Pull-to-refresh (`onRefresh`, `refreshing`)

**Study:** `src/screens/Home/`, feed list components

**🛠 Build:** An infinite-scroll feed with pull-to-refresh, connected to your React Query hooks from Phase 3.

### Week 8 — Performance Optimization

**Bluesky patterns:**
- **`getComponent`** instead of `component` on screen definitions (lazy loading)
- **Memoization** — heavy use of `useMemo`, `useCallback` everywhere in the codebase
- **React Compiler** — `babel-plugin-react-compiler` in `package.json` (auto-memoization)
- **`select` in queries** — Transform data before it hits components to prevent unnecessary re-renders ([post-feed.ts](file:///Users/hieu/workplace/social-app/src/state/queries/post-feed.ts) reuses previously selected pages)

> [!IMPORTANT]
> In React web, performance is "nice to have". In React Native, it's **critical**. A janky scroll means users uninstall your app.

---

## Phase 5: Platform-Specific Code (Weeks 9-10)
**Goal:** Ship one codebase to iOS, Android, and Web.

### Week 9 — Platform File Extensions

**Bluesky pattern:** Use file extensions for platform-specific implementations:
```
App.native.tsx       ← iOS + Android
App.web.tsx          ← Web (react-native-web)
Splash.tsx           ← Default/iOS
Splash.android.tsx   ← Android override
Splash.web.tsx       ← Web override
Loader.tsx           ← Default (native)
Loader.web.tsx       ← Web override
```

**Also used:** `Platform.OS` checks and the `web()` / `native()` / `platform()` utility functions from [atoms.ts](file:///Users/hieu/workplace/social-app/src/alf/atoms.ts).

**Study:** Search for `.web.tsx` and `.native.tsx` files across the codebase.

### Week 10 — Custom Native Modules

Bluesky writes custom native modules when Expo/RN can't do it:
```
modules/
├── expo-bluesky-gif-view/     ← Swift/Kotlin GIF player
├── expo-emoji-picker/          ← Native emoji keyboard
├── expo-scroll-forwarder/      ← Native scroll coordination
├── bottom-sheet/               ← Custom bottom sheet
└── expo-bluesky-swiss-army/    ← Utilities (haptics, referrer)
```

**🛠 Exercise:** Create a simple Expo module (e.g. vibration wrapper) to understand the native bridge.

---

## Phase 6: Production Features (Weeks 11-12)
**Goal:** Add the polish that makes a real app.

### Week 11 — i18n, Accessibility, Modals

| Feature | Bluesky's approach | Files to study |
|---|---|---|
| **i18n** | Lingui (`@lingui/react`) with `msg` macro | `src/locale/`, `lingui.config.ts` |
| **a11y** | Props on every interactive element | `src/state/a11y.tsx`, any `Button` usage |
| **Modals/Dialogs** | Custom Dialog system | `src/components/Dialog/` |
| **Toasts** | `sonner-native` (native) + `sonner` (web) | `src/components/Toast/` |
| **Bottom sheets** | Custom `@discord/bottom-sheet` fork | `modules/bottom-sheet/` |

### Week 12 — Push Notifications, Video, Feature Flags

| Feature | Library | Files |
|---|---|---|
| Push notifications | `expo-notifications` | `src/lib/hooks/useNotificationHandler.ts` |
| Video playback | `expo-video` + `hls.js` | `src/components/video/` |
| Feature flags | GrowthBook | `@growthbook/growthbook-react` in dependencies |
| Error monitoring | Sentry | `@sentry/react-native` |
| Analytics | Custom | `src/analytics/` |

---

## Final Project: Build Your Social App 🏗️

Apply everything by building a simplified social app with:

- [ ] **Expo + TypeScript** setup
- [ ] **ALF-style design system** (tokens, atoms, themes, ThemeProvider)
- [ ] **React Navigation** with nested tab + stack navigators
- [ ] **React Query** for all server state, with offline persistence
- [ ] **Infinite scroll feed** using FlatList/FlashList
- [ ] **Auth flow** with session management
- [ ] **Platform-specific code** for web + native
- [ ] **i18n** with Lingui
- [ ] **Dark mode** via theme system
- [ ] **Accessibility** props on all interactive elements

---

## Key Patterns Cheat Sheet

| Pattern | Web Way | Bluesky/RN Way |
|---|---|---|
| Entry point | `index.html` | `index.js` + `App.native.tsx` |
| Routing | React Router / Next.js | React Navigation (stack + tabs) |
| Styling | CSS / Tailwind | `StyleSheet.create()` / ALF atoms |
| Scrolling | Native browser scroll | `FlatList` / `FlashList` (virtualized) |
| Storage | `localStorage` | MMKV (sync) / AsyncStorage (async) |
| Touch feedback | `:hover`, `:active` | `Pressable` states (press, hover) |
| Platform code | N/A | `.web.tsx` / `.native.tsx` / `.ios.tsx` |
| Animations | CSS transitions | React Native Reanimated |
| State | Zustand / Redux | React Query + Context + persisted storage |
| Testing | Vitest / Playwright | Jest + `@testing-library/react-native` + Maestro (E2E) |
