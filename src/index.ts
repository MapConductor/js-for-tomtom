// The framework-independent half of the TomTom Orbis provider: controller,
// overlay renderers, layers, designs and view state. A UI binding
// (`vue-for-tomtom`, and later `react-for-tomtom`) adds only its map view
// component on top. See VUE_PORT.md.
//
// Moved out of react-for-tomtom without changes, except that
// `useTomTomViewState` (a React hook) stays with the React binding.
export { TomTomProvider } from './TomTomProvider';
export { TomTomViewController } from './TomTomViewController';
export { TomTomDesign } from './TomTomDesign';
export { TomTomViewState } from './TomTomViewState';
export type { TomTomMapDesignType } from './TomTomDesign';
export type { TomTomViewStateInterface, TomTomViewStateParams } from './TomTomViewState';
export type { TomTomConfig } from './TomTomProvider';
export { ZoomAltitudeConverter } from './zoom/ZoomAltitudeConverter';
