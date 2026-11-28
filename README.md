# A scrolled ReactViewGroup whose child blends draws nothing it scrolled into view

React Native 0.90.0-nightly-20261128-32260ddbe, from the [React Native reproducer template](https://github.com/react-native-community/reproducer-react-native). `ScrolledView` (`ReproducerApp/android/app/src/main/java/com/reproducerapp/ScrolledViewManager.kt`) is a `ReactViewManager` whose `ReactViewGroup` scrolls its content with `View.scrollTo` by its `scrollOffset` prop. `App.tsx` renders three 100x100 yellow `ScrolledView`s with `overflow: 'hidden'` on a blue screen, each holding a red 100x100 child as far below its top as the box scrolls:

1. `scrolled, child blends`: `scrollOffset` 100, the child with `mixBlendMode: 'multiply'`;
2. `scrolled`: `scrollOffset` 100, the child without a blend mode;
3. `child blends`: `scrollOffset` 0, the child with `mixBlendMode: 'multiply'`.

Each box shows its red child, the multiply over yellow leaving red.

## Steps

By hand, on an Android 10 or later device:

1. Build and install the release APK: `cd ReproducerApp && yarn install && cd android && ./gradlew assembleRelease && adb install -r app/build/outputs/apk/release/app-release.apk`.
2. Open the app. The `scrolled` and `child blends` boxes show red; the `scrolled, child blends` box shows the blue screen behind it.

Scripted: `./reproduce.sh`, with one Android device attached (`ANDROID_SERIAL` picks one of several) and node, yarn and a JDK installed, builds and installs the app, takes a screenshot, and reads each box's colour at its middle. It exits 1 while the `scrolled, child blends` box shows anything but red and the other two red, 0 once it shows red too, and 2 when a step fails. The screenshot lands in `screenshot.png`.
