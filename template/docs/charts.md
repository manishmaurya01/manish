# Chart guide

Charts use Chart.js 4 with the `react-chartjs-2` wrapper.

## Registration

`src/components/charts/chartSetup.js` registers the modules once:

- scales: category, linear, logarithmic, radial linear
- elements: point, line, bar, arc
- plugins: title, tooltip, legend, filler

It also sets the default font family and muted label colour. `ChartCard`
imports this module, so importing `ChartCard` anywhere is enough to register
Chart.js. Import `chartSetup` directly only if you render a `Chart` yourself.

## ChartCard

```jsx
import ChartCard, { axisOptions, chartColors } from "./components/charts/ChartCard";

const data = {
  labels: ["Jan", "Feb", "Mar"],
  datasets: [
    { label: "Revenue", data: [12, 19, 15], borderColor: chartColors[0] },
  ],
};

<ChartCard
  title="Revenue"
  subtitle="Last three months"
  type="line"
  data={data}
  height="md"
  showLegend
  options={{ scales: axisOptions({ currency: true }) }}
/>;
```

Props:

| Prop | Purpose |
| --- | --- |
| `title`, `subtitle` | Card heading |
| `type` | Chart.js type: `line` (default), `bar`, `radar`, etc. |
| `data`, `options` | Passed to `react-chartjs-2` (`baseOptions` merges `options`) |
| `height` | `sm`, `md` or `lg` canvas wrapper height |
| `showLegend` | Enables the shared legend styling |
| `action`, `footer` | Card slots |
| `className` | Extra card classes |

`baseOptions` disables the default legend, applies the shared dark tooltip and
adds axis options for non-radial charts. Overrides are merged, not replaced.

## DonutCard

```jsx
<DonutCard
  title="Traffic by source"
  labels={["Direct", "Organic", "Referral"]}
  values={[48, 32, 20]}
  centerValue="18.4k"
  centerLabel="Visitors"
/>
```

It renders a doughnut with a custom centred label and a legend beneath it.

## Theming

Series colours are explicit (`chartColors`) rather than CSS variables, so a
chart keeps its meaning in both light and dark mode. Grid lines use a muted
tone from `--chart-grid` equivalents in `axisOptions`.

To rebrand charts, update `chartColors` and the values in `chartSetup.js` and
`axisOptions`, then verify the `/ui/charts` page in both themes.

## Layout notes

The canvas wrapper has a fixed height per `height` value, which prevents layout
shift during load. Charts are responsive with `maintainAspectRatio: false`, so
give the parent a defined width. Reused datasets live in
`src/data/dashboardData.js`.
