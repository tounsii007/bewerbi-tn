/// <reference types="nativewind/types" />

// Ambient declarations needed after upgrade to Expo SDK 56 / React Native 0.86 /
// nativewind 4.2.5 / tailwindcss 4, which no longer ship these themselves.

// CSS side-effect imports (e.g. `import "../global.css"`) used by nativewind.
declare module "*.css" {}

// `global` is referenced in source for web DOM access. RN 0.86 no longer
// declares the legacy `global` ambient; alias it to globalThis.
declare const global: typeof globalThis;
