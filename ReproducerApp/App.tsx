import {
  requireNativeComponent,
  StatusBar,
  StyleSheet,
  Text,
  View,
  type ViewProps,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

// A View whose native view is a ReactViewGroup scrolled by `scrollOffset` points (android/app/src/main/java/com/reproducerapp/ScrolledViewManager.kt).
const ScrolledView =
  requireNativeComponent<ViewProps & { scrollOffset: number }>('ScrolledView');

type Case = {
  readonly label: string;
  readonly scrollOffset: number;
  readonly blends: boolean;
};

const cases: readonly Case[] = [
  { label: 'scrolled, child blends', scrollOffset: 100, blends: true },
  { label: 'scrolled', scrollOffset: 100, blends: false },
  { label: 'child blends', scrollOffset: 0, blends: true },
];

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#0000ff" />
      <Cases />
    </SafeAreaProvider>
  );
}

function Cases() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={[styles.screen, { paddingTop: safeAreaInsets.top + 16 }]}>
      {cases.map(({ label, scrollOffset, blends }) => (
        <View key={label} style={styles.row}>
          <ScrolledView
            accessible
            accessibilityLabel={label}
            scrollOffset={scrollOffset}
            style={styles.box}
          >
            <View
              style={[
                styles.child,
                { top: scrollOffset },
                blends && styles.blending,
              ]}
            />
          </ScrolledView>
          <Text style={styles.caption}>
            {label}: scrollOffset {scrollOffset}
            {blends ? ", mixBlendMode 'multiply'" : ''}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#0000ff',
  },
  row: {
    alignItems: 'center',
    marginTop: 24,
  },
  box: {
    width: 100,
    height: 100,
    overflow: 'hidden',
    backgroundColor: '#ffff00',
  },
  child: {
    position: 'absolute',
    left: 0,
    width: 100,
    height: 100,
    backgroundColor: '#ff0000',
  },
  blending: {
    mixBlendMode: 'multiply',
  },
  caption: {
    marginTop: 8,
    fontSize: 12,
    color: '#ffffff',
  },
});

export default App;
