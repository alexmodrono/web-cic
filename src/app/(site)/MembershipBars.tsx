'use client';

import { useMemo } from 'react';
import { EChartsBarChart, type ChartConfig } from '@/components/evilcharts/charts/echarts-bar-chart';
import { membershipMetrics, type MembershipPoint } from './club-history';

const number = (value: number) => value.toLocaleString('en-GB');
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]!);
const config: ChartConfig = { members: { label: 'Members', colors: { light: ['#002147'] } } };
// The latest snapshot carries the story in navy; earlier ones step back to a navy tint that keeps 3:1 on the paper.
const earlier = '#778797';

export default function MembershipBars({ points, compact = false }: { points: MembershipPoint[]; compact?: boolean }) {
  const options = useMemo(() => ({
    textStyle: { fontFamily: 'DM Sans, Arial, sans-serif' },
    grid: { top: 28, bottom: compact ? 28 : 40, left: compact ? 14 : 42, right: 8 }, // room for the first bar's label
    xAxis: {
      type: 'category', data: points.map(({ period }) => period), boundaryGap: true,
      axisLine: { show: true, lineStyle: { color: '#c9c9c0' } }, axisTick: { show: false },
      axisLabel: { color: '#66675f', fontSize: compact ? 10 : 11, margin: 14, interval: 0,
        formatter: (value: string) => value.replace('Sep ', 'Sep\n') },
      splitLine: { show: false },
    },
    yAxis: {
      type: 'value', min: 0, splitNumber: 3, minInterval: 1,
      axisLine: { show: false }, axisTick: { show: false },
      axisLabel: { show: !compact, color: '#66675f', fontSize: 10, formatter: (value: number) => number(value) },
      splitLine: { show: !compact, lineStyle: { color: '#deded5', type: [3, 5] } },
    },
    tooltip: {
      trigger: 'axis', triggerOn: 'mousemove|click', confine: true, transitionDuration: 0,
      backgroundColor: '#fffefb', borderColor: '#d5d5ce', borderWidth: 1, padding: 0,
      extraCssText: 'box-shadow:0 4px 20px #0021470c;border-radius:2px;white-space:normal;',
      axisPointer: { type: 'shadow', shadowStyle: { color: '#00214706' } },
      formatter: (params: { dataIndex: number }[]) => {
        const index = params[0]?.dataIndex;
        const point = points[index];
        if (!point) return '';
        const { change } = membershipMetrics(points, index);
        return `<div class="membership-tooltip"><span>${escapeHtml(point.period)}</span><strong>${number(point.members)} <small>members</small></strong>${change !== null ? `<p>${change > 0 ? '+' : ''}${number(change)} since the previous snapshot</p>` : '<p>The founding cohort</p>'}</div>`;
      },
    },
  }), [points, compact]);
  // Only the two ends are labelled; the tooltip and the data table carry the rest.
  const label = (value: number, index: number) => (index === 0 && points.length > 1 ? `${number(value)} founders` : index === points.length - 1 ? number(value) : '');

  return <EChartsBarChart data={points} config={config} renderer="svg" className="membership-bars" animation={false}
    barRadius={1} barCategoryGap={12} chartOptions={options}>
    <EChartsBarChart.Grid />
    <EChartsBarChart.XAxis dataKey="period" hideDots />
    <EChartsBarChart.YAxis hideDots />
    <EChartsBarChart.Tooltip />
    <EChartsBarChart.Bar dataKey="members" variant="default" valueFormatter={label} datumColor={(index) => (index === points.length - 1 ? undefined : earlier)} enableHoverHighlight />
  </EChartsBarChart>;
}
