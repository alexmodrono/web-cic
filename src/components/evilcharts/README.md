# Evil Charts

Vendored from the official Evil Charts registry on 2 October 2026:
https://evilcharts.com/docs/echarts/bar-chart/static

Registry item: `https://evilcharts.com/r/echarts-bar-chart.json`, plus its five
`echarts-*` UI dependencies. The upstream MIT licence is in `LICENSE`.

Local adaptations:

- Imports resolve through `@/components/evilcharts`.
- The chart frame uses scoped CSS from `club-history.css` instead of requiring
  Tailwind across the application. Unused optional legend/loading UI retains its
  upstream utility classes; style those before enabling those features.
- `Bar.valueFormatter` adds permanent value labels with overlap avoidance. It also receives the
  bar's index; returning an empty string leaves that bar unlabelled.
- `Bar.datumColor` overrides the fill of individual bars, for emphasis.
- Imperative engine state remains in a ref, read inside effects and callbacks.
  Handler snapshots update after commit rather than during React rendering.

`MembershipBars.tsx` supplies the club palette (the latest snapshot in navy, earlier ones in a
navy tint with 3:1 contrast on the paper), labels for the first and latest bars, responsive axes and escaped HTML
tooltips. `MembershipChart.tsx` loads the renderer separately and supplies a
server-rendered accessible data table. Bar animation is disabled for both views.
