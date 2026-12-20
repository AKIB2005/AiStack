### When to use

Animated voice assistant-style orb built from layered conic gradients. Reads the shared AI state contract and reacts to real microphone loudness.

### Features

Six conic gradients share a CSS `--angle` property. The preview uses simulated amplitude; pass a live `amplitude` signal to react to audio.

### Accessibility

#### Reduced Motion

Uses `useReducedMotion` alongside a CSS `@media (prefers-reduced-motion: reduce)` rule.
When enabled, rotation pauses, amplitude reactivity is disabled and state changes apply
instantly. This is a purely decorative component with no interactive or semantic content.
