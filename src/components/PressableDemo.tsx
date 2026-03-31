import { useState } from 'react'
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
  Platform,
} from 'react-native'

// ──────────────────────────────────────────────
// PressableDemo - Day 4: Interaction Primitives
// ──────────────────────────────────────────────
export function PressableDemo() {
  const [log, setLog] = useState<string[]>([])

  const addLog = (msg: string) => {
    setLog((prev) => [msg, ...prev].slice(0, 5))
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.header}>Pressable Deep Dive</Text>

      {/* 1. Basic Opacity + Scale Feedback */}
      <View style={styles.section}>
        <Text style={styles.title}>1. State-driven Styling</Text>
        <Text style={styles.desc}>
          Pass a function to `style` to change appearance based on pressed state.
        </Text>
        <Pressable
          onPress={() => addLog('Basic button pressed')}
          // 📝 Learning: style can take a function receiving state ({ pressed, hovered, focused })
          style={({ pressed }) => [
            styles.baseBtn,
            styles.primaryBtn,
            pressed && styles.pressedState,
          ]}
        >
          {({ pressed }) => (
            <Text style={[styles.btnText, pressed && styles.pressedText]}>
              {pressed ? 'Holding...' : 'Press me'}
            </Text>
          )}
        </Pressable>
      </View>

      {/* 2. hitSlop (Touch Target Size) */}
      <View style={styles.section}>
        <Text style={styles.title}>2. hitSlop (Touch Targets)</Text>
        <Text style={styles.desc}>
          Apple/Google recommend minimum 44x44pt touch targets. For small icons,
          use hitSlop to invisible expand the touchable area.
        </Text>
        <View style={styles.hitSlopDemoRow}>
          <Pressable
            onPress={() => addLog('Small icon (no slop) pressed')}
            style={styles.iconBtn}
          >
            <Text style={styles.iconTxt}>✖</Text>
          </Pressable>
          <Text style={styles.vsText}>VS</Text>
          <View style={styles.hitSlopVisualizer}>
            <Pressable
              onPress={() => addLog('Small icon (hitSlop) pressed')}
              style={styles.iconBtn}
              // 📝 Learning: Expands touch area outward by 20 points in all directions
              // Very useful for small close buttons (X) or info icons.
              hitSlop={20}
              // To see it visually on the web
              // @ts-ignore
              onMouseEnter={() => { console.log('mouse enter') }}
              onMouseLeave={() => { console.log('mouse leave') }}
            >
              <Text style={styles.iconTxt}>✖</Text>
            </Pressable>
            {/* Fake visual bounds purely for demo structure */}
            <View style={styles.hitSlopBounds} pointerEvents="none" />
          </View>
        </View>
      </View>

      {/* 3. Android Ripple (Native Feedback) */}
      <View style={styles.section}>
        <Text style={styles.title}>3. android_ripple</Text>
        <Text style={styles.desc}>
          Material Design ink ripple. Ignored on iOS/Web (mostly).
        </Text>
        <Pressable
          onPress={() => addLog('Ripple button pressed')}
          style={styles.baseBtn}
          // 📝 Learning: borderless=true draws ripple outside bounds. 
          // Needs a parent container with overflow='hidden' to clip nicely if radius applies.
          android_ripple={{ color: 'rgba(0,133,255,0.2)', borderless: false }}
        >
          <Text style={styles.btnTextOutline}>Native Ripple</Text>
        </Pressable>

        <View style={styles.rippleContainer}>
          <Pressable
            onPress={() => addLog('Borderless ripple pressed')}
            style={styles.iconBtn}
            android_ripple={{ color: 'rgba(0,133,255,0.3)', borderless: true, radius: 24 }}
          >
            <Text style={styles.iconTxt}>★</Text>
          </Pressable>
          <Text style={styles.caption}>Borderless inside overflow:hidden</Text>
        </View>
      </View>

      {/* 4. Press Events Lifecycle */}
      <View style={styles.section}>
        <Text style={styles.title}>4. Event Lifecycle</Text>
        <Pressable
          onPressIn={() => addLog('⬇ onPressIn')}
          onPressOut={() => addLog('⬆ onPressOut')}
          onPress={() => addLog('✓ onPress')}
          onLongPress={() => addLog('⏱️ onLongPress')}
          // ⚠️ Edge case: delayLongPress defaults to 500ms
          delayLongPress={1000}
          style={({ pressed }) => [styles.baseBtn, styles.dangerBtn, pressed && styles.dangerPressed]}
        >
          <Text style={styles.btnText}>Hold for 1s</Text>
        </Pressable>
      </View>

      {/* Log Output */}
      <View style={styles.logSection}>
        <Text style={styles.logHeader}>Event Log</Text>
        {log.map((entry, idx) => (
          <Text key={idx} style={[styles.logText, idx === 0 && styles.logTextLatest]}>
            {entry}
          </Text>
        ))}
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  content: { padding: 16, paddingBottom: 64 },
  header: { fontSize: 24, fontWeight: '800', marginBottom: 24, color: '#111827' },
  section: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  title: { fontSize: 16, fontWeight: '700', color: '#1f2937', marginBottom: 4 },
  desc: { fontSize: 13, color: '#6b7280', marginBottom: 16, lineHeight: 18 },

  baseBtn: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#e5e7eb',
  },
  primaryBtn: { backgroundColor: '#0085ff', borderColor: '#0085ff' },
  pressedState: { opacity: 0.8, transform: [{ scale: 0.98 }] },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  btnTextOutline: { color: '#0085ff', fontSize: 16, fontWeight: '600' },
  pressedText: { opacity: 0.8 },

  hitSlopDemoRow: { flexDirection: 'row', alignItems: 'center', gap: 24, alignSelf: 'center' },
  iconBtn: { padding: 8, backgroundColor: '#f3f4f6', borderRadius: 8 },
  iconTxt: { fontSize: 18, color: '#374151' },
  vsText: { color: '#9ca3af', fontWeight: 'bold' },

  hitSlopVisualizer: { position: 'relative', alignItems: 'center', justifyContent: 'center' },
  hitSlopBounds: {
    position: 'absolute',
    top: -20, bottom: -20, left: -20, right: -20,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: 'rgba(239, 68, 68, 0.4)',
    backgroundColor: 'rgba(239, 68, 68, 0.05)',
    borderRadius: 4,
  },

  rippleContainer: {
    marginTop: 16,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    overflow: 'hidden', // Clips borderless ripple
    backgroundColor: '#fafafa'
  },
  caption: { fontSize: 12, color: '#6b7280', marginTop: 8 },

  dangerBtn: { borderColor: '#ef4444' },
  dangerPressed: { backgroundColor: '#feecf0' },

  logSection: { marginTop: 8, padding: 16, backgroundColor: '#1e293b', borderRadius: 12 },
  logHeader: { color: '#94a3b8', fontSize: 12, fontWeight: '600', marginBottom: 8, textTransform: 'uppercase' },
  logText: { color: '#cbd5e1', fontSize: 13, fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace', marginBottom: 4 },
  logTextLatest: { color: '#10b981', fontWeight: '700' }, // Green for latest
})
