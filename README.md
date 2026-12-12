# @mapconductor/js-for-tomtom

The framework-independent half of the MapConductor TomTom Orbis provider:
controller, overlay renderers and layers, designs, view state and
zoom/altitude conversion. UI bindings add only a map view on top:
`@mapconductor/vue-for-tomtom` today, `react-for-tomtom` later
(see `../VUE_PORT.md`).

Moved out of react-for-tomtom without behaviour changes. Until react-for-tomtom
is switched over, the same code exists in both places: fix bugs in both.

Apps do not install this directly; it comes with the binding package.
`./state` is the native-safe entry (view state and designs, no `@tomtom-org/maps-sdk` at runtime).

```shell
npm run build   # tsup (no stylesheet: the TomTom SDK loads its CSS itself)
npm test        # node:test cases, no DOM or WebGL needed
```
