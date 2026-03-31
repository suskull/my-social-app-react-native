# Phase 1: Foundations — Detailed Implementation Plan

Build your React Native foundations by learning core primitives (Week 1) and implementing a simplified ALF-style design system (Week 2), inspired by the [Bluesky social-app](file:///Users/hieu/workplace/social-app/src/alf).

> [!IMPORTANT]
> **Expo Go compatibility:** Your project uses SDK 55, which may not work with the Play Store version of Expo Go. Before starting, either downgrade to SDK 54 (`npm install expo@~54.0.0 && npx expo install --fix`) or connect your S24 Ultra via USB and press `a` in the terminal to install the compatible Expo Go APK.

---

## Week 1: Core Primitives (Days 1-5)

### Day 1-2: Basic Components & Layout

#### [NEW] [src/components/ProfileCard.tsx](file:///Users/hieu/workplace/social-app/src/components/ProfileCard.tsx)

Build a **Profile Card** component to practice all core primitives at once:

- `<View>` — Container with flexbox layout (replaces `<div>`)
- `<Text>` — Display name, handle, bio (replaces `<span>`, `<p>`)
- `<Image>` — Avatar and cover photo (replaces `<img>`)
- `<Pressable>` — Follow button with `onPress` (replaces `<button>`)
- `StyleSheet.create()` — All styles as JS objects (replaces CSS)

**Key learnings:**
1. Flexbox defaults to `flexDirection: 'column'` (unlike web's `row`)
2. No CSS cascading — every `<Text>` must have its own style
3. `borderRadius`, `padding`, `margin` use raw numbers (dp), not `px`/`rem`

#### ⚠️ Edge Cases & Gotchas

**`<View>` edge cases:**
- **No `onClick`** — `<View>` is NOT touchable. If you add `onPress` nothing happens. You MUST wrap in `<Pressable>` or use `<TouchableOpacity>`.
  ```tsx
  // ❌ WRONG — silently does nothing
  <View onPress={() => alert('hi')}>

  // ✅ Escape hatch
  <Pressable onPress={() => alert('hi')}>
  ```
- **Overflow is `hidden` by default on Android**, but `visible` on iOS. If your child is clipped on Android but looks fine on iOS, add `overflow: 'visible'` explicitly.
  ```tsx
  // ❌ Shadow gets clipped on Android
  <View style={{ elevation: 5 }}>
    <View style={{ /* child slightly overflows */ }} />
  </View>

  // ✅ Escape hatch: explicit overflow
  <View style={{ elevation: 5, overflow: 'visible' }}>
  ```
- **`zIndex` without `elevation`** — On Android, `zIndex` alone doesn't always work for overlapping. You may need `elevation` too. On iOS, `zIndex` works fine.

**`<Text>` edge cases:**
- **Text MUST be inside `<Text>`** — Unlike web where any element can have text content, bare strings outside `<Text>` crash the app.
  ```tsx
  // ❌ CRASH: "Text strings must be rendered within a <Text>"
  <View>Hello</View>

  // ✅ Always wrap
  <View><Text>Hello</Text></View>
  ```
- **Nested `<Text>` inherits styles** — This is the ONE exception to "no cascading". `<Text>` inside `<Text>` inherits parent's font styles (color, size, weight). Views don't cascade, but Text does.
  ```tsx
  // ✅ Inner <Text> inherits red color
  <Text style={{ color: 'red' }}>
    Hello <Text style={{ fontWeight: 'bold' }}>World</Text>
  </Text>
  ```
- **`numberOfLines` truncation** — Use `numberOfLines={2}` + `ellipsizeMode="tail"` to truncate. But beware: on Android, `ellipsizeMode="clip"` sometimes adds unwanted space.
- **`<Text>` has no `onClick` SEO** — Unlike `<a>` on web, tappable text should use `<Pressable>` wrapping or the `onPress` prop directly on `<Text>` (yes, `<Text onPress>` works but has no visual feedback — escape hatch: use `<Pressable>` instead).

**`<Image>` edge cases:**
- **No `alt` prop** — Use `accessibilityLabel` instead for screen readers.
- **Requires explicit dimensions** — Unlike web `<img>` which auto-sizes from the file, RN `<Image>` MUST have `width` and `height` or it renders as 0×0.
  ```tsx
  // ❌ Invisible — no intrinsic size
  <Image source={{ uri: 'https://...' }} />

  // ✅ Must specify size
  <Image source={{ uri: 'https://...' }} style={{ width: 80, height: 80 }} />

  // ✅ Or use flex + aspectRatio
  <Image source={{ uri: '...' }} style={{ width: '100%', aspectRatio: 16/9 }} />
  ```
- **`require()` vs `uri`** — Local images use `require('./img.png')`, remote use `{ uri: 'https://...' }`. Mixing them up gives confusing errors.
- **Image caching** — RN's built-in `<Image>` has poor caching. Escape hatch: use `expo-image` (which Bluesky uses), which supports caching, blur hash placeholders, transitions, and WebP.
  ```tsx
  // ✅ Production escape hatch
  import { Image } from 'expo-image'
  <Image source="https://..." placeholder={blurhash} transition={200} />
  ```

**`StyleSheet` edge cases:**
- **No shorthand properties** — No `margin: '10px 20px'`, no `border: '1px solid red'`. Every property is separate.
  ```tsx
  // ❌ Web habit — doesn't work
  { margin: '10 20' }

  // ✅ RN way
  { marginVertical: 10, marginHorizontal: 20 }
  ```
- **`StyleSheet.create()` freezes styles** — You can't mutate them later. Use array syntax `style={[styles.base, dynamicStyle]}` for dynamic values.
- **Percentage vs number** — `width: '50%'` works, but `borderRadius: '50%'` does NOT on native. Use a large number like `9999` for a circle. Escape hatch: use `borderRadius: width / 2` calculated from the element's dimensions.

---

### Day 3: Text & TextInput

#### [NEW] `src/components/EditProfile.tsx`

Build a simple **Edit Profile** form:

- `<TextInput>` — Name and bio inputs
- `<TextInput multiline>` — Textarea equivalent for bio
- `<KeyboardAvoidingView>` — Push content up when keyboard appears
- `useState` — Form state management (same as React web)

#### ⚠️ Edge Cases & Gotchas

**`<TextInput>` edge cases:**
- **`onChangeText` vs `onChange`** — Use `onChangeText` (gives string directly). `onChange` gives a native event object which is NOT the same as web's `e.target.value`.
  ```tsx
  // ❌ Web habit
  <TextInput onChange={(e) => setText(e.target.value)} />

  // ✅ RN way
  <TextInput onChangeText={(text) => setText(text)} />
  ```
- **Android `TextInput` has default underline/padding** — It looks ugly by default. Escape hatch:
  ```tsx
  // ✅ Remove Android's default underline + extra padding
  <TextInput
    underlineColorAndroid="transparent"
    style={{ paddingVertical: 0 }}  // Android adds hidden padding
  />
  ```
- **`secureTextEntry`** — use this for passwords, NOT `type="password"` (that's web).
- **Keyboard covers input** — The keyboard literally covers your form on Android. Without `KeyboardAvoidingView`, users can't see what they're typing.
  ```tsx
  // ✅ Essential for forms
  import { KeyboardAvoidingView, Platform } from 'react-native'
  <KeyboardAvoidingView
    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
  >
  ```
  **Escape hatch:** If `KeyboardAvoidingView` doesn't work well (it often doesn't in complex layouts), use `react-native-keyboard-aware-scroll-view` or `react-native-avoid-softinput`.
- **`autoFocus` with keyboard** — On Android, `autoFocus` opens the keyboard immediately which can cause janky animations if used during screen transitions. Escape hatch: delay focus with `setTimeout` or use `InteractionManager.runAfterInteractions()`.
- **`maxLength` race condition** — Quickly typed IME input (e.g. Chinese, Japanese, Korean) can exceed `maxLength` briefly. Validate in `onChangeText` too.

---

### Day 4: Pressable States & Feedback

#### [MODIFY] [src/components/ProfileCard.tsx](file:///Users/hieu/workplace/social-app/src/components/ProfileCard.tsx)

Enhance the Follow button with proper touch feedback:

```tsx
<Pressable
  onPress={handleFollow}
  style={({ pressed }) => [
    styles.button,
    pressed && styles.buttonPressed,
  ]}
>
  {({ pressed }) => (
    <Text style={pressed ? styles.textPressed : styles.text}>Follow</Text>
  )}
</Pressable>
```

#### ⚠️ Edge Cases & Gotchas

**`<Pressable>` edge cases:**
- **`hitSlop`** — Small buttons are hard to tap on mobile. Apple recommends minimum 44×44pt touch targets. Escape hatch: use `hitSlop` to extend the touchable area without changing visual size.
  ```tsx
  // ✅ Invisible 10pt padding around the button
  <Pressable hitSlop={10} onPress={onPress}>
  ```
- **`delayLongPress`** — Default long press delay is 500ms. If your long press gestures feel slow, customize it.
- **Pressable vs TouchableOpacity** — `TouchableOpacity` automatically fades on press. `Pressable` gives you full control but NO default feedback. If you forget to style the pressed state, users get zero feedback. Escape hatch: use `TouchableOpacity` when you just want a simple press with opacity fade.
  ```tsx
  // Quick escape hatch when you just want opacity feedback
  import { TouchableOpacity } from 'react-native'
  <TouchableOpacity activeOpacity={0.7} onPress={onPress}>
  ```
- **Ripple on Android** — Android users expect a ripple effect. Escape hatch:
  ```tsx
  <Pressable
    android_ripple={{ color: 'rgba(0,0,0,0.1)', borderless: false }}
    onPress={onPress}
  >
  ```
- **Nested Pressables** — Pressing an inner Pressable also triggers the outer one. Escape hatch: the inner `onPress` must call `e.stopPropagation()` — but this doesn't always work in RN! The real fix is to use `onStartShouldSetResponder` or redesign your component to avoid nesting.
- **`disabled` prop blocks ALL interactions** — including accessibility. If you want to show a disabled state but keep the element focusable for screen readers, use `aria-disabled` with custom styling instead.

---

### Day 5: ScrollView & SafeAreaView

#### [NEW] `src/screens/HomeScreen.tsx`

Build a **Home Screen** that displays a list of profile cards.

#### ⚠️ Edge Cases & Gotchas

**`<SafeAreaView>` edge cases:**
- **DO NOT use RN's built-in `SafeAreaView`** — it only works on iOS and has bugs. Always use the library version.
  ```tsx
  // ❌ import { SafeAreaView } from 'react-native'     — broken on Android
  // ✅ import { SafeAreaView } from 'react-native-safe-area-context'
  ```
  Install: `npx expo install react-native-safe-area-context`
- **Samsung S24 Ultra display cutout** — Your phone has a punch-hole camera. `SafeAreaView` handles this automatically, but test that content doesn't hide behind it in landscape mode.
- **`edges` prop** — Sometimes you only want safe area on top/bottom, not sides. Use `edges={['top', 'bottom']}` to control which edges get insets.

**`<ScrollView>` edge cases:**
- **NEVER put a `<ScrollView>` inside a `<ScrollView>` with the same direction** — This causes gesture conflicts (which scroll view should scroll?). Escape hatch: use `nestedScrollEnabled={true}` on Android, but it's still janky.
- **`ScrollView` renders ALL children immediately** — If you have 1000 items, it renders 1000 items. Your app WILL freeze. Escape hatch: use `FlatList` for long lists (covered in Phase 4).
- **`contentContainerStyle` vs `style`** — `style` applies to the fixed outer container. `contentContainerStyle` applies to the scrollable inner content. Getting this wrong causes super confusing layout bugs.
  ```tsx
  // ❌ This does NOT center content vertically
  <ScrollView style={{ justifyContent: 'center' }}>

  // ✅ This does
  <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}>
  ```
- **Keyboard dismissal** — Tapping outside a TextInput inside a ScrollView does NOT dismiss the keyboard by default. Escape hatch:
  ```tsx
  <ScrollView keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag">
  ```
- **`refreshControl` for pull-to-refresh** — This is the RN way to add pull-to-refresh. It's a prop, not a wrapper component.

---

## Week 2: ALF-style Design System (Days 6-10)

### Day 6: Design Tokens

#### [NEW] [src/alf/tokens.ts](file:///Users/hieu/workplace/social-app/src/alf/tokens.ts)

Define your design tokens (like CSS custom properties):

```ts
export const space = {
  _2xs: 2, xs: 4, sm: 8, md: 12, lg: 16, xl: 20, _2xl: 24, _3xl: 32,
} as const

export const fontSize = {
  xs: 12, sm: 13, md: 14, lg: 16, xl: 18, _2xl: 22, _3xl: 28,
} as const

export const borderRadius = {
  xs: 4, sm: 8, md: 12, full: 999,
} as const
```

#### ⚠️ Edge Cases & Gotchas

- **`as const` is critical** — Without it, TypeScript widens `4` to `number` and you lose autocompletion + type safety.
- **Font scaling** — Android and iOS both have system-level font size settings (accessibility). Your `fontSize` tokens will be MULTIPLIED by the system font scale. A user with "Largest" text can make your `fontSize: 14` render as `fontSize: 24`, breaking your layout. Escape hatch:
  ```tsx
  // ✅ Disable font scaling on specific Text
  <Text allowFontScaling={false}>Fixed size</Text>

  // ✅ Or cap the maximum scale
  <Text maxFontSizeMultiplier={1.3}>Capped scaling</Text>
  ```
  > [!WARNING]
  > Disabling `allowFontScaling` entirely is an **accessibility violation**. Use `maxFontSizeMultiplier` instead to cap it at a reasonable value, and test your layouts at 1.3x scale.
- **Number vs dp vs px** — All numbers in RN are in **density-independent pixels (dp)**. On your S24 Ultra (3x density), `16` dp = `48` physical pixels. You never need to think about this — RN handles it.

---

### Day 7: Atomic Styles

#### [NEW] [src/alf/atoms.ts](file:///Users/hieu/workplace/social-app/src/alf/atoms.ts)

Create atomic style objects (RN equivalent of Tailwind utilities):

```ts
import { StyleSheet } from 'react-native'
import { space, borderRadius } from './tokens'

export const atoms = StyleSheet.create({
  flex_1: { flex: 1 },
  flex_row: { flexDirection: 'row' },
  flex_col: { flexDirection: 'column' },
  items_center: { alignItems: 'center' },
  justify_center: { justifyContent: 'center' },
  p_sm: { padding: space.sm },
  p_lg: { padding: space.lg },
  gap_sm: { gap: space.sm },
  gap_md: { gap: space.md },
  rounded_full: { borderRadius: borderRadius.full },
  w_full: { width: '100%' },
  overflow_hidden: { overflow: 'hidden' },
})
```

#### ⚠️ Edge Cases & Gotchas

- **Array style merging** — `style={[a, b, c]}` works like `Object.assign(a, b, c)` — later values override earlier ones. BUT if you mix `StyleSheet.create()` IDs with plain objects, the plain objects always override.
  ```tsx
  // Last wins: padding will be 20, not 8
  <View style={[{ padding: 8 }, { padding: 20 }]} />
  ```
- **`gap` is only supported in RN 0.71+** — Your project (0.83) is fine, but be aware if you ever downgrade. Escape hatch for older RN: use `marginBottom` on children.
- **`flex: 1` in ScrollView** — If a child of ScrollView has `flex: 1`, it collapses to height 0 because ScrollView has infinite height. Escape hatch: use `minHeight` or `flexGrow: 1` on the `contentContainerStyle` instead.
  ```tsx
  // ❌ Child collapses inside ScrollView
  <ScrollView>
    <View style={{ flex: 1 }}>...</View>
  </ScrollView>

  // ✅ Fix
  <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
    <View style={{ flex: 1 }}>...</View>
  </ScrollView>
  ```
- **Falsy values in arrays** — `style={[styles.base, condition && styles.extra]}` works because RN ignores `false`/`undefined` in style arrays. This is safe and idiomatic.

---

### Day 8: Theme System

#### [NEW] [src/alf/themes.ts](file:///Users/hieu/workplace/social-app/src/alf/themes.ts)

Define light and dark themes with color palettes.

#### [NEW] [src/alf/index.tsx](file:///Users/hieu/workplace/social-app/src/alf/index.tsx)

Create [ThemeProvider](file:///Users/hieu/workplace/social-app/src/alf/index.tsx#64-119), [useTheme()](file:///Users/hieu/workplace/social-app/src/alf/index.tsx#124-130), [useAlf()](file:///Users/hieu/workplace/social-app/src/alf/index.tsx#120-123) hooks.

#### [MODIFY] [App.tsx](file:///Users/hieu/workplace/my-social-app/App.tsx)

Wrap the app in `<ThemeProvider theme="light">`.

#### ⚠️ Edge Cases & Gotchas

- **StatusBar color** — Switching to dark mode but forgetting the StatusBar leaves white text on white background (or vice versa). Always sync:
  ```tsx
  <StatusBar barStyle={theme === 'dark' ? 'light-content' : 'dark-content'} />
  ```
- **Navigation bar (Android)** — The bottom system nav bar doesn't auto-theme. Escape hatch: use `expo-navigation-bar`:
  ```tsx
  import * as NavigationBar from 'expo-navigation-bar'
  NavigationBar.setBackgroundColorAsync(theme === 'dark' ? '#000' : '#fff')
  ```
- **Context re-renders** — Changing the theme re-renders EVERY component that calls [useTheme()](file:///Users/hieu/workplace/social-app/src/alf/index.tsx#124-130). In a large app, this can cause visible jank. Escape hatch: split the context — Bluesky puts font settings and theme in the same context (see their [Alf](file:///Users/hieu/workplace/social-app/src/alf/index.tsx#29-45) type), but if performance is an issue, you can split into `ThemeContext` and `FontContext`.
- **`useColorScheme()` hook** — Detects the system's dark/light preference. But on some Android devices (including Samsung), it doesn't update in real-time when the user toggles Settings. Escape hatch: use `Appearance.addChangeListener()` and debounce.
- **Dynamic status bar per screen** — Different screens might need different status bar styles (e.g. transparent on a profile with a cover photo). Escape hatch: `<StatusBar>` component inside individual screens overrides the global one (last mounted wins).

---

### Day 9: Platform Utilities

#### [NEW] [src/alf/util/platform.ts](file:///Users/hieu/workplace/social-app/src/alf/util/platform.ts)

```ts
import { Platform } from 'react-native'

export function web<T>(styles: T): T | undefined {
  return Platform.OS === 'web' ? styles : undefined
}

export function native<T>(styles: T): T | undefined {
  return Platform.OS !== 'web' ? styles : undefined
}

export function ios<T>(styles: T): T | undefined {
  return Platform.OS === 'ios' ? styles : undefined
}

export function android<T>(styles: T): T | undefined {
  return Platform.OS === 'android' ? styles : undefined
}
```

#### ⚠️ Edge Cases & Gotchas

- **`Platform.select` exists too** — It's the built-in alternative but is less composable in style arrays.
  ```tsx
  // Built-in way
  Platform.select({ ios: { shadowColor: '#000' }, android: { elevation: 5 } })
  ```
- **Shadows: iOS vs Android** — This is the MOST common cross-platform headache. iOS uses `shadowColor/Offset/Opacity/Radius`. Android ignores ALL of them and only uses `elevation`. You almost always need both.
  ```tsx
  // ✅ Must specify both
  const shadow = {
    // iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    // Android
    elevation: 4,
  }
  ```
  Escape hatch: use `react-native-shadow-2` or `expo-blur` for more control on Android.
- **Platform file extensions** — Files like `Component.android.tsx` and `Component.ios.tsx` are auto-resolved by Metro bundler. But `.web.tsx` only works with the web bundler. This is how Bluesky ships different implementations per platform.
- **`Platform.Version`** — Returns API level on Android (number like `34`) and OS version on iOS (string like `"17.4"`). Be careful with the type difference!

---

### Day 10: Refactor All Components

#### [MODIFY] [src/components/ProfileCard.tsx](file:///Users/hieu/workplace/social-app/src/components/ProfileCard.tsx)
#### [MODIFY] `src/components/EditProfile.tsx`
#### [MODIFY] `src/screens/HomeScreen.tsx`

Refactor all Week 1 components to use the ALF design system:

**Before:**
```tsx
<View style={{ padding: 16, backgroundColor: '#fff' }}>
```
**After:**
```tsx
const t = useTheme()
<View style={[a.p_lg, t.atoms.bg]}>
```

#### ⚠️ Edge Cases & Gotchas

- **Style array ordering matters** — The last style wins in a conflict. Theme atoms should generally come first (base), component-specific styles second (overrides).
  ```tsx
  // ✅ Component bg overrides theme bg
  <View style={[t.atoms.bg, styles.card]}>

  // ❌ Theme bg overrides your card bg
  <View style={[styles.card, t.atoms.bg]}>
  ```
- **`StyleSheet.flatten()`** — If you ever need to read the resolved value of a composed style (for debugging or passing to a library), use `StyleSheet.flatten([a, b, c])`. This is the escape hatch for style debugging.
  ```tsx
  console.log(StyleSheet.flatten([a.p_lg, t.atoms.bg]))
  // → { padding: 16, backgroundColor: '#fff' }
  ```
- **TypeScript style types** — Some libraries expect `ViewStyle` but you're passing `TextStyle`. Use `StyleProp<ViewStyle>` for component prop types. If types conflict, escape hatch: `as any` (last resort) or create proper type unions.

---

## File Structure After Phase 1

```
src/
├── alf/
│   ├── tokens.ts           ← spacing, fontSize, borderRadius
│   ├── atoms.ts            ← atomic style objects
│   ├── themes.ts           ← light/dark theme definitions
│   ├── index.tsx            ← ThemeProvider + useTheme()
│   └── util/
│       └── platform.ts     ← web() / native() / ios() / android()
├── components/
│   ├── ProfileCard.tsx      ← View, Text, Image, Pressable
│   └── EditProfile.tsx      ← TextInput, KeyboardAvoidingView
└── screens/
    └── HomeScreen.tsx       ← ScrollView + SafeAreaView + ProfileCards
```

---

## Verification Plan

### Manual Testing (via Expo Go on your S24 Ultra)

1. **Profile Card renders correctly** — Avatar loads, text visible, Follow button has press feedback
2. **Edit Profile form works** — Keyboard pushes content up, inputs accept text
3. **Home Screen scrolls** — Multiple ProfileCards scroll smoothly
4. **Theme toggling** — Switch between light/dark, confirm all colors update including StatusBar
5. **Edge case testing:**
   - Set phone to **largest font size** in Settings → verify layouts don't break
   - Rotate to **landscape** → verify SafeAreaView handles the camera cutout
   - Test **nested Text** style inheritance
   - Verify **Android ripple** on Pressable buttons
   - Test `keyboardShouldPersistTaps` behavior in ScrollView with TextInputs
   - Add a `web()` style and confirm it has no effect on Android

> If you can't get Expo Go working on device, run `npx expo start --web` with `react-native-web` installed and test in your browser. Install: `npx expo install react-native-web react-dom @expo/metro-runtime`.

---

# Phase 2: Navigation & Routing (Weeks 3-4)

*Transitioning from a manual state-based tab switcher to a production-grade React Navigation architecture.*

### Week 3: Stack & Tab Navigators (Days 11-15)

#### [NEW] `src/navigation/TabNavigator.tsx`
Create a Bottom Tab Navigator for main sections: Home, Search, Messages, Notifications, Profile. Each tab should render a `StackNavigator` (e.g., `HomeStack`) to ensure native-like screen-pushing behavior per tab.

#### ⚠️ Edge Cases & Gotchas (iOS/Android)
- **Nested Navigators & Android Back Button:** If you have a Stack inside a Tab, the Android physical back button behaves unexpectedly if not configured. It sometimes exits the app instead of popping the stack.
  *Escape hatch: Ensure React Navigation's `backBehavior` is set on the tab, or handle `BackHandler` explicitly.*
- **Header Overlapping:** Using `headerTransparent: true` causes content to render *underneath* the header, getting covered by notches or the dynamic island.
  *Escape hatch: Use `useHeaderHeight()` hook to calculate `paddingTop` for your ScrollView.*
- **Memory Leaks with Background Tabs:** React Navigation keeps tab screens mounted to preserve state. If your "Edit Profile" tab holds heavy camera dependencies or large lists, your app will crash from OOM (Out of Memory) on older Androids.
  *Escape hatch: Set `unmountOnBlur: true` for heavy screens or use `<Freeze>` / `useFocusEffect` to pause intensive operations.*

#### 💼 Job Interview Focus
- **"How does React Navigation differ from React Router?"** -> Explain that web routing unmounts DOM nodes on URL changes, whereas native navigation pushes new screens onto a **native screen stack**. Re-rendering is completely different, memory management is much harder natively, and screen state is cached by default.

### Week 4: Deep Linking & Auth Guards (Days 16-20)

#### [NEW] `src/navigation/RootNavigator.tsx`
Implement an Auth Stack (Login/Register) and App Stack (Tabs), dynamically swapping based on auth state.

#### ⚠️ Edge Cases & Gotchas
- **Deep Linking Cold Start vs Background:** Handling a deep link works differently based on app state. If the app is killed (Cold Start), iOS/Android passes the URL initially. If backgrounded, a native event listener fires.
  *Escape hatch: expo-linking's `useURL()` hook simplifies this, but be aware of the underlying lifecycle differences.*
- **Universal Links vs App Links:** iOS forces Universal Links (`apple-app-site-association` file), Android uses App Links (`assetlinks.json`). Setting up the backend to serve these `.well-known` files perfectly is often the hardest part of mobile linking.
- **Flickering Auth States:** Reading a token from async storage takes time. Users will see a "flash" of the Login screen before jumping to Home if you don't stall rendering.
  *Escape hatch: Show an `expo-splash-screen` until the session token is fully resolved to avoid UI jumping.*

#### 💼 Job Interview Focus
- **"How do you secure routes in React Native?"** -> Explain conditional rendering of navigators (e.g. `isTokenValid ? <AppStack /> : <AuthStack />`). Mention that state-driven navigation prevents users from manually deep-linking into protected screens if they lack authorization.

---

# Phase 3: State Management (Weeks 5-6)

### Week 5: React Query on Mobile (Days 21-25)

#### [NEW] `src/state/queries/post-feed.ts`
Implement `useInfiniteQuery` for the Home feed to handle pagination (cursors).

#### ⚠️ Edge Cases & Gotchas
- **App State vs Window Focus:** React Query's `refetchOnWindowFocus` defaults to web tab behavior. On mobile, this maps to the `AppState` API (background to active). Refetching every time the user unlocks their phone drains battery and data.
  *Escape hatch: Customize `AppState` listeners to trigger React Query refetches only if the app was backgrounded for more than X minutes.*
- **Network Flakiness (Subways, Elevators):** Mobile connections drop frequently.
  *Escape hatch: Use `@tanstack/react-query-persist-client` combined with offline-first techniques, persisting the cache to disk so the feed loads instantly on app launch.*

#### 💼 Job Interview Focus
- **"Why React Query over Redux for mobile?"** -> Answer: "Redux is great for UI state, but social apps consist of 95% *server state* (feeds, profiles). React Query handles caching, infinite scroll cursors, error retries, and offline persistence seamlessly. I pair it with Zustand for local UI shell state (like Modals or Theme)."

### Week 6: Session & App Preferences (Days 26-30)

#### ⚠️ Edge Cases & Gotchas
- **AsyncStorage is Slow:** On startup, awaiting `AsyncStorage` blocks the JS thread.
  *Escape hatch: Use `react-native-mmkv`. It leverages JSI to be synchronous and up to 30x faster. Bluesky relies heavily on MMKV.*
- **Secure Storage Vulnerabilities:** Do NOT store JWT tokens in raw AsyncStorage, as rooted Android devices can read them easily via ADB.
  *Escape hatch: Use `expo-secure-store` which encrypts data automatically via iOS Keychain / Android Keystore.*

---

# Phase 4: Lists & Performance (Weeks 7-8)

### Week 7: Infinite Scrolling & Virtualization (Days 31-35)

#### [MODIFY] `src/screens/HomeScreen.tsx`
Replace `<ScrollView>` with an optimized `<FlatList>` or `@shopify/flash-list`.

#### ⚠️ Edge Cases & Gotchas
- **The "Janky Scroll" Problem:** `<FlatList>` still drops frames with complex items because it destroys and recreates React views as you scroll.
  *Escape hatch: Adopt Shopify's `<FlashList>`. It uses UI element recycling (similar to Android's `RecyclerView`), bringing 60+ FPS scrolling to heavy feeds.*
- **`keyExtractor` Crash:** Rapid pagination can yield duplicated cursor items from a backend. If `<FlatList>` receives duplicate keys, it completely crashes the UI.
  *Escape hatch: Always handle backend deduplication locally or uniquely suffix your keys (`${item.id}-${index}`).*
- **Android Pull-to-Refresh Gap:** `RefreshControl` handles pull-to-refresh, but on customized headers, it creates a weird empty white space gap specifically on Android.

#### 💼 Job Interview Focus
- **"What is your approach to mobile performance?"** -> "I focus on minimizing the main-thread workload. I replace `ScrollView` with `FlashList` for memory efficiency, avoid inline functions in `renderItem` methods, limit nested `<View>` structures (flattening layout), and use tools like Hermes to increase JS execution speed."

### Week 8: Memoization & The React Compiler (Days 36-40)

#### ⚠️ Edge Cases & Gotchas
- **Anonymous Functions in List Items:** `onPress={() => navigate(id)}` inside a list item creates a new function reference every scroll frame, destroying memoization.
  *Escape hatch: Break item components into memoized standalone functions that accept pre-bound callbacks.*
- **Heavy Context Re-renders:** A single massive `ThemeContext` updates all components. Splitting state prevents global re-renders.

---

# Phase 5: Platform-Specific Code (Weeks 9-10)

### Week 9: Cross-Platform Extensions (Days 41-45)

#### ⚠️ Edge Cases & Gotchas
- **Web DOM vs Native Hierarchy:** A modal on Web often utilizes `React.createPortal` to escape CSS overflow constraints. RN doesn't need portals in the same way; it layers absolute views or uses native `Modal`.
- **File Extensions:** Using `.native.tsx`, `.ios.tsx`, `.web.tsx` allows Metro to automatically bundle the right file. Code remains clean rather than littered with `if (Platform.OS === 'ios')`.

#### 💼 Job Interview Focus
- **"How do you share logic between Web and Native?"** -> Discuss separating hooks, data layers, and utils into a shared package/folder, while the UI layer remains loosely coupled to specific platforms. Emphasize "Learn once, write anywhere" over "Write once, run anywhere."

### Week 10: Native Modules (Days 46-50)

#### ⚠️ Edge Cases & Gotchas
- **Main Thread JSI vs Bridge:** Older native modules use an asynchronous bridge, causing delays in rendering (e.g. keyboard popping up slowly). 
  *Escape hatch: Modern Expo Modules utilize JSI (JavaScript Interface), allowing synchronous execution of Swift/Kotlin methods directly on the JS thread.*

---

# Phase 6: Production Features (Weeks 11-12)

### Week 11 & 12: Analytics, A11y, Push, and OTA

#### ⚠️ Edge Cases & Gotchas
- **A11y Ordering:** Android's TalkBack and iOS's VoiceOver group structural components differently. Using `accessible={true}` aggressively groups elements, destroying natural screen reader progression.
- **Push Notification Background Issues:** iOS aggressively kills background activity. If a user receives a push notification and swipes it away without tapping, your app code does not run. 
- **Over-The-Air (OTA) Updates vs Native Builds:** `expo-updates` patch JS bundles instantly. However, if you add a new native library to `package.json` (like `expo-av`), an OTA update will crash the app silently.
  *Escape hatch: Native code changes require a full App Store/Play Store binary release.*

#### 💼 Job Interview Focus
- **"What's your experience with CI/CD in React Native?"** -> Mention using EAS (Expo Application Services) Build / Fastlane. Explain the difference between OTA (JS only) deployments and Native distributions. This shows you are a production-ready engineer, not just a tinkerer.
