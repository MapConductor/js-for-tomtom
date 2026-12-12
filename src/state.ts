// Native-safe entry point: only the plain-data view state and design types. The root
// barrel pulls in `@tomtom-org/maps-sdk` at runtime -- fine for bundlers targeting a
// browser, but Metro/Hermes evaluates that eagerly and the SDK needs browser globals
// (window, document) that do not exist in React Native. react-for-tomtom's `./state`
// (used by reactnative-for-tomtom) re-exports from here.
//
// Both exports refer to the web SDK as types only (`TomTomDesign`'s `StyleInput` is an
// `import type`), so nothing is pulled in at runtime.
export { TomTomDesign, type TomTomMapDesignType } from './TomTomDesign';
export {
  TomTomViewState,
  type TomTomViewStateInterface,
  type TomTomViewStateParams,
} from './TomTomViewState';
