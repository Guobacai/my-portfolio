<script setup>
import { computed, onMounted, onUnmounted, ref } from "vue";
import {
  BarController,
  BarElement,
  CategoryScale,
  Chart,
  Legend,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  Tooltip,
} from "chart.js";
import finData from "./rocket-lab-fin-data.json";

Chart.register(
  BarController,
  BarElement,
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend
);

const QUARTER_ORDER = ["q1", "q2", "q3", "q4"];

const quarterlySeries = computed(() => {
  const points = [];

  for (const year of Object.keys(finData.past).sort()) {
    for (const quarter of QUARTER_ORDER) {
      const entry = finData.past[year][quarter];
      if (!entry) continue;
      const productRevenueM = entry.productRevenueExact / 1_000_000;
      const serviceRevenueM = entry.serviceRevenueExact / 1_000_000;
      points.push({
        label: `${quarter.toUpperCase()} '${year.slice(2)}`,
        revenueM: entry.revenueExact / 1_000_000,
        revenueLabel: entry.revenue,
        productRevenueM,
        serviceRevenueM,
        productRevenuePct: (productRevenueM / (productRevenueM + serviceRevenueM)) * 100,
        serviceRevenuePct: (serviceRevenueM / (productRevenueM + serviceRevenueM)) * 100,
      });
    }
  }

  return points.map((point, index) => {
    const prev = points[index - 1];
    const growthPct = prev
      ? ((point.revenueM - prev.revenueM) / prev.revenueM) * 100
      : null;
    return { ...point, growthPct };
  });
});

const backlogSeries = computed(() => {
  const points = [];

  for (const year of Object.keys(finData.past).sort()) {
    for (const quarter of QUARTER_ORDER) {
      const entry = finData.past[year][quarter];
      if (!entry) continue;
      points.push({
        label: `${quarter.toUpperCase()} '${year.slice(2)}`,
        backlogB: entry.backlog.totalExact / 1_000_000_000,
        backlogLabel: entry.backlog.total,
      });
    }
  }

  return points.map((point, index) => {
    const prev = points[index - 1];
    const growthPct = prev
      ? ((point.backlogB - prev.backlogB) / prev.backlogB) * 100
      : null;
    return { ...point, growthPct };
  });
});

const marginSeries = computed(() => {
  const points = [];

  for (const year of Object.keys(finData.past).sort()) {
    for (const quarter of QUARTER_ORDER) {
      const entry = finData.past[year][quarter];
      if (!entry) continue;
      const productMarginPct =
        ((entry.productRevenueExact - entry.productCostExact) / entry.productRevenueExact) * 100;
      const serviceMarginPct =
        ((entry.serviceRevenueExact - entry.serviceCostExact) / entry.serviceRevenueExact) * 100;
      const totalRevenueExact = entry.productRevenueExact + entry.serviceRevenueExact;
      const totalCostExact = entry.productCostExact + entry.serviceCostExact;
      const overallMarginPct = ((totalRevenueExact - totalCostExact) / totalRevenueExact) * 100;
      points.push({
        label: `${quarter.toUpperCase()} '${year.slice(2)}`,
        productMarginPct,
        serviceMarginPct,
        overallMarginPct,
      });
    }
  }

  return points;
});

const opExSeries = computed(() => {
  const points = [];

  for (const year of Object.keys(finData.past).sort()) {
    for (const quarter of QUARTER_ORDER) {
      const entry = finData.past[year][quarter];
      if (!entry) continue;
      const researchAndDevelopmentM = entry.researchAndDevelopmentExpenseExact / 1_000_000;
      const generalAndAdminM = entry.generalAndAdminExpenseExact / 1_000_000;
      points.push({
        label: `${quarter.toUpperCase()} '${year.slice(2)}`,
        researchAndDevelopmentM,
        generalAndAdminM,
        totalOpExM: researchAndDevelopmentM + generalAndAdminM,
      });
    }
  }

  return points.map((point, index) => {
    const prev = points[index - 1];
    const researchAndDevelopmentGrowthPct = prev
      ? ((point.researchAndDevelopmentM - prev.researchAndDevelopmentM) / prev.researchAndDevelopmentM) * 100
      : null;
    const generalAndAdminGrowthPct = prev
      ? ((point.generalAndAdminM - prev.generalAndAdminM) / prev.generalAndAdminM) * 100
      : null;
    return { ...point, researchAndDevelopmentGrowthPct, generalAndAdminGrowthPct };
  });
});

const cashFlowSeries = computed(() => {
  const points = [];

  for (const year of Object.keys(finData.past).sort()) {
    for (const quarter of QUARTER_ORDER) {
      const entry = finData.past[year][quarter];
      if (!entry) continue;
      points.push({
        label: `${quarter.toUpperCase()} '${year.slice(2)}`,
        operatingM: entry.cashFlow.operatingExact / 1_000_000,
        operatingLabel: entry.cashFlow.operating,
        derived: entry.cashFlow.cashFlowDerived,
      });
    }
  }

  return points;
});

const growthLabelPlugin = {
  id: "growthLabels",
  afterDatasetsDraw(chart) {
    const lineDatasetIndex = chart.data.datasets.findIndex(
      (dataset) => dataset.type === "line"
    );
    if (lineDatasetIndex === -1) return;

    const { ctx } = chart;
    const meta = chart.getDatasetMeta(lineDatasetIndex);
    const values = chart.data.datasets[lineDatasetIndex].data;

    ctx.save();
    ctx.font = "600 11px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";

    meta.data.forEach((point, index) => {
      const value = values[index];
      if (value == null) return;
      ctx.fillStyle = "#eab308";
      ctx.fillText(`${value >= 0 ? "+" : ""}${value.toFixed(1)}%`, point.x, point.y - 10);
    });

    ctx.restore();
  },
};

const revenueSplitLabelPlugin = {
  id: "revenueSplitLabels",
  afterDatasetsDraw(chart) {
    const barDatasetIndexes = chart.data.datasets
      .map((dataset, index) => (dataset.type === "bar" ? index : null))
      .filter((index) => index !== null);
    if (barDatasetIndexes.length === 0) return;

    const { ctx } = chart;
    ctx.save();
    ctx.font = "600 10px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#ffffff";

    barDatasetIndexes.forEach((datasetIndex) => {
      const meta = chart.getDatasetMeta(datasetIndex);
      const pctValues = chart.data.datasets[datasetIndex].revenuePct;
      meta.data.forEach((bar, index) => {
        const pct = pctValues?.[index];
        if (pct == null) return;
        const { x, y, base } = bar;
        const height = Math.abs(base - y);
        if (height < 14) return;
        ctx.fillText(`${pct.toFixed(0)}%`, x, (y + base) / 2);
      });
    });

    ctx.restore();
  },
};

const overallMarginLabelPlugin = {
  id: "overallMarginLabels",
  afterDatasetsDraw(chart) {
    const barDatasetIndexes = chart.data.datasets
      .map((dataset, index) => (dataset.type === "bar" ? index : null))
      .filter((index) => index !== null);
    if (barDatasetIndexes.length === 0) return;

    const overallValues = chart.data.overallMarginPct;
    if (!overallValues) return;

    const { ctx } = chart;
    ctx.save();
    ctx.font = "600 11px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillStyle = "#1e3a8a";

    const metas = barDatasetIndexes.map((index) => chart.getDatasetMeta(index));

    overallValues.forEach((value, dataIndex) => {
      if (value == null) return;
      const topY = Math.min(...metas.map((meta) => meta.data[dataIndex].y));
      const x = metas[0].data[dataIndex].x;
      ctx.fillText(`${value.toFixed(1)}%`, x, topY - 6);
    });

    ctx.restore();
  },
};

const opExTotalLabelPlugin = {
  id: "opExTotalLabels",
  afterDatasetsDraw(chart) {
    const barDatasetIndexes = chart.data.datasets
      .map((dataset, index) => (dataset.type === "bar" ? index : null))
      .filter((index) => index !== null);
    if (barDatasetIndexes.length === 0) return;

    const totalValues = chart.data.totalOpExM;
    if (!totalValues) return;

    const { ctx } = chart;
    ctx.save();
    ctx.font = "600 11px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillStyle = "#1e3a8a";

    const metas = barDatasetIndexes.map((index) => chart.getDatasetMeta(index));

    totalValues.forEach((value, dataIndex) => {
      if (value == null) return;
      const topY = Math.min(...metas.map((meta) => meta.data[dataIndex].y));
      const x = metas[0].data[dataIndex].x;
      ctx.fillText(`$${value.toFixed(0)}M`, x, topY - 6);
    });

    ctx.restore();
  },
};

const chartCanvas = ref(null);
const backlogChartCanvas = ref(null);
const backlogGrowthChartCanvas = ref(null);
const marginChartCanvas = ref(null);
const opExChartCanvas = ref(null);
const opExGrowthChartCanvas = ref(null);
const cashFlowChartCanvas = ref(null);
let chartInstance = null;
let backlogChartInstance = null;
let backlogGrowthChartInstance = null;
let marginChartInstance = null;
let opExChartInstance = null;
let opExGrowthChartInstance = null;
let cashFlowChartInstance = null;

onMounted(() => {
  const series = quarterlySeries.value;

  chartInstance = new Chart(chartCanvas.value, {
    plugins: [growthLabelPlugin, revenueSplitLabelPlugin],
    data: {
      labels: series.map((point) => point.label),
      datasets: [
        {
          type: "bar",
          label: "Product revenue ($M)",
          data: series.map((point) => point.productRevenueM),
          revenuePct: series.map((point) => point.productRevenuePct),
          backgroundColor: "#3b82f6",
          stack: "revenue",
          borderRadius: { topLeft: 0, topRight: 0, bottomLeft: 4, bottomRight: 4 },
          yAxisID: "y",
          order: 2,
        },
        {
          type: "bar",
          label: "Service revenue ($M)",
          data: series.map((point) => point.serviceRevenueM),
          revenuePct: series.map((point) => point.serviceRevenuePct),
          backgroundColor: "#93c5fd",
          stack: "revenue",
          borderRadius: { topLeft: 4, topRight: 4, bottomLeft: 0, bottomRight: 0 },
          yAxisID: "y",
          order: 2,
        },
        {
          type: "line",
          label: "QoQ growth (%)",
          data: series.map((point) => point.growthPct),
          borderColor: "#f97316",
          backgroundColor: "#f97316",
          pointBackgroundColor: series.map((point) =>
            point.growthPct == null
              ? "transparent"
              : point.growthPct >= 0
                ? "#16a34a"
                : "#dc2626"
          ),
          pointBorderColor: series.map((point) =>
            point.growthPct == null
              ? "transparent"
              : point.growthPct >= 0
                ? "#16a34a"
                : "#dc2626"
          ),
          pointRadius: 5,
          tension: 0.3,
          spanGaps: true,
          yAxisID: "y1",
          order: 1,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          labels: { font: { family: "DM Sans" } },
        },
        tooltip: {
          callbacks: {
            label: (context) => {
              if (context.dataset.yAxisID === "y1") {
                return context.parsed.y == null
                  ? "QoQ growth: n/a"
                  : `QoQ growth: ${context.parsed.y >= 0 ? "+" : ""}${context.parsed.y.toFixed(1)}%`;
              }
              const pct = context.dataset.revenuePct[context.dataIndex];
              return `${context.dataset.label}: $${context.parsed.y.toFixed(1)}M (${pct.toFixed(0)}%)`;
            },
            footer: (contexts) => {
              const barContext = contexts.find((context) => context.dataset.yAxisID === "y");
              if (!barContext) return undefined;
              return `Total revenue: ${series[barContext.dataIndex].revenueLabel}`;
            },
          },
        },
      },
      scales: {
        x: {
          stacked: true,
        },
        y: {
          type: "linear",
          position: "left",
          beginAtZero: true,
          stacked: true,
          title: { display: true, text: "Revenue ($M)" },
        },
        y1: {
          type: "linear",
          position: "right",
          grace: "20%",
          grid: { drawOnChartArea: false },
          title: { display: true, text: "QoQ growth (%)" },
        },
      },
    },
  });

  const backlog = backlogSeries.value;

  backlogChartInstance = new Chart(backlogChartCanvas.value, {
    data: {
      labels: backlog.map((point) => point.label),
      datasets: [
        {
          type: "bar",
          label: "Total backlog ($B)",
          data: backlog.map((point) => point.backlogB),
          backgroundColor: "#3b82f6",
          borderRadius: 4,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (context) => `Backlog: ${backlog[context.dataIndex].backlogLabel}`,
          },
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          title: { display: true, text: "Backlog ($B)" },
        },
      },
    },
  });

  backlogGrowthChartInstance = new Chart(backlogGrowthChartCanvas.value, {
    plugins: [growthLabelPlugin],
    data: {
      labels: backlog.map((point) => point.label),
      datasets: [
        {
          type: "line",
          label: "QoQ backlog growth (%)",
          data: backlog.map((point) => point.growthPct),
          borderColor: "#f97316",
          backgroundColor: "#f97316",
          pointBackgroundColor: backlog.map((point) =>
            point.growthPct == null
              ? "transparent"
              : point.growthPct >= 0
                ? "#16a34a"
                : "#dc2626"
          ),
          pointBorderColor: backlog.map((point) =>
            point.growthPct == null
              ? "transparent"
              : point.growthPct >= 0
                ? "#16a34a"
                : "#dc2626"
          ),
          pointRadius: 5,
          tension: 0.3,
          spanGaps: true,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (context) =>
              context.parsed.y == null
                ? "QoQ growth: n/a"
                : `QoQ growth: ${context.parsed.y >= 0 ? "+" : ""}${context.parsed.y.toFixed(1)}%`,
          },
        },
      },
      scales: {
        y: {
          grace: "20%",
          title: { display: true, text: "QoQ growth (%)" },
        },
      },
    },
  });

  const margin = marginSeries.value;

  marginChartInstance = new Chart(marginChartCanvas.value, {
    plugins: [overallMarginLabelPlugin],
    data: {
      labels: margin.map((point) => point.label),
      overallMarginPct: margin.map((point) => point.overallMarginPct),
      datasets: [
        {
          type: "bar",
          label: "Product gross margin (%)",
          data: margin.map((point) => point.productMarginPct),
          backgroundColor: "#3b82f6",
          borderRadius: 4,
        },
        {
          type: "bar",
          label: "Service gross margin (%)",
          data: margin.map((point) => point.serviceMarginPct),
          backgroundColor: "#93c5fd",
          borderRadius: 4,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "top",
          labels: { font: { family: "DM Sans" } },
        },
        tooltip: {
          callbacks: {
            label: (context) => `${context.dataset.label}: ${context.parsed.y.toFixed(1)}%`,
            footer: (contexts) => {
              const dataIndex = contexts[0]?.dataIndex;
              if (dataIndex == null) return undefined;
              return `Overall gross margin: ${margin[dataIndex].overallMarginPct.toFixed(1)}%`;
            },
          },
        },
      },
      scales: {
        y: {
          grace: "20%",
          title: { display: true, text: "Gross margin (%)" },
        },
      },
    },
  });

  const opEx = opExSeries.value;

  opExChartInstance = new Chart(opExChartCanvas.value, {
    plugins: [opExTotalLabelPlugin],
    data: {
      labels: opEx.map((point) => point.label),
      totalOpExM: opEx.map((point) => point.totalOpExM),
      datasets: [
        {
          type: "bar",
          label: "R&D expense ($M)",
          data: opEx.map((point) => point.researchAndDevelopmentM),
          backgroundColor: "#3b82f6",
          stack: "opex",
          borderRadius: { topLeft: 0, topRight: 0, bottomLeft: 4, bottomRight: 4 },
        },
        {
          type: "bar",
          label: "G&A expense ($M)",
          data: opEx.map((point) => point.generalAndAdminM),
          backgroundColor: "#93c5fd",
          stack: "opex",
          borderRadius: { topLeft: 4, topRight: 4, bottomLeft: 0, bottomRight: 0 },
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "top",
          labels: { font: { family: "DM Sans" } },
        },
        tooltip: {
          callbacks: {
            label: (context) => `${context.dataset.label}: $${context.parsed.y.toFixed(1)}M`,
            footer: (contexts) => {
              const dataIndex = contexts[0]?.dataIndex;
              if (dataIndex == null) return undefined;
              return `Total operating expense: $${opEx[dataIndex].totalOpExM.toFixed(1)}M`;
            },
          },
        },
      },
      scales: {
        x: {
          stacked: true,
        },
        y: {
          beginAtZero: true,
          stacked: true,
          grace: "10%",
          title: { display: true, text: "Operating expense ($M)" },
        },
      },
    },
  });

  opExGrowthChartInstance = new Chart(opExGrowthChartCanvas.value, {
    data: {
      labels: opEx.map((point) => point.label),
      datasets: [
        {
          type: "line",
          label: "R&D QoQ growth (%)",
          data: opEx.map((point) => point.researchAndDevelopmentGrowthPct),
          borderColor: "#3b82f6",
          backgroundColor: "#3b82f6",
          pointRadius: 5,
          tension: 0.3,
          spanGaps: true,
        },
        {
          type: "line",
          label: "G&A QoQ growth (%)",
          data: opEx.map((point) => point.generalAndAdminGrowthPct),
          borderColor: "#f97316",
          backgroundColor: "#f97316",
          pointRadius: 5,
          tension: 0.3,
          spanGaps: true,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          labels: { font: { family: "DM Sans" } },
        },
        tooltip: {
          callbacks: {
            label: (context) =>
              context.parsed.y == null
                ? `${context.dataset.label.replace("QoQ growth", "growth")}: n/a`
                : `${context.dataset.label}: ${context.parsed.y >= 0 ? "+" : ""}${context.parsed.y.toFixed(1)}%`,
          },
        },
      },
      scales: {
        y: {
          grace: "20%",
          title: { display: true, text: "QoQ growth (%)" },
        },
      },
    },
  });

  const cashFlow = cashFlowSeries.value;

  cashFlowChartInstance = new Chart(cashFlowChartCanvas.value, {
    data: {
      labels: cashFlow.map((point) => point.label),
      datasets: [
        {
          type: "bar",
          label: "Operating cash flow ($M)",
          data: cashFlow.map((point) => point.operatingM),
          backgroundColor: cashFlow.map((point) =>
            point.operatingM >= 0 ? "#16a34a" : "#dc2626"
          ),
          borderRadius: 4,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (context) => {
              const point = cashFlow[context.dataIndex];
              return `Operating cash flow: ${point.operatingLabel}${point.derived ? " (derived)" : ""}`;
            },
          },
        },
      },
      scales: {
        y: {
          grace: "10%",
          title: { display: true, text: "Operating cash flow ($M)" },
        },
      },
    },
  });
});

onUnmounted(() => {
  chartInstance?.destroy();
  backlogChartInstance?.destroy();
  backlogGrowthChartInstance?.destroy();
  marginChartInstance?.destroy();
  opExChartInstance?.destroy();
  opExGrowthChartInstance?.destroy();
  cashFlowChartInstance?.destroy();
});
</script>

<template>
  <div class="rocketlab-page">
    <div class="rocketlab-content">
      <router-link to="/interests" class="back-link">&larr; Interests</router-link>

      <div class="section-label">Investment</div>
      <h1 class="rocketlab-title">Rocket Lab</h1>
      <div class="rocketlab-ticker">RKLB</div>

      <div class="revenue-chart-card">
        <h2 class="chart-title">Quarterly Revenue</h2>
        <div class="chart-wrapper">
          <canvas ref="chartCanvas"></canvas>
        </div>
      </div>

      <div class="revenue-chart-card">
        <h2 class="chart-title">Backlog</h2>
        <div class="chart-subtitle">Total backlog by quarter</div>
        <div class="chart-wrapper chart-wrapper--sm">
          <canvas ref="backlogChartCanvas"></canvas>
        </div>
        <div class="chart-subtitle">QoQ backlog growth rate</div>
        <div class="chart-wrapper chart-wrapper--sm">
          <canvas ref="backlogGrowthChartCanvas"></canvas>
        </div>
      </div>

      <div class="revenue-chart-card">
        <h2 class="chart-title">Gross Margin</h2>
        <div class="chart-subtitle">Product vs. service gross margin by quarter</div>
        <div class="chart-wrapper chart-wrapper--sm">
          <canvas ref="marginChartCanvas"></canvas>
        </div>
      </div>

      <div class="revenue-chart-card">
        <h2 class="chart-title">Operating Expense</h2>
        <div class="chart-subtitle">R&amp;D vs. G&amp;A expense by quarter</div>
        <div class="chart-wrapper chart-wrapper--sm">
          <canvas ref="opExChartCanvas"></canvas>
        </div>
        <div class="chart-subtitle">R&amp;D and G&amp;A QoQ growth rate</div>
        <div class="chart-wrapper chart-wrapper--sm">
          <canvas ref="opExGrowthChartCanvas"></canvas>
        </div>
      </div>

      <div class="revenue-chart-card">
        <h2 class="chart-title">Cash Flow</h2>
        <div class="chart-subtitle">Operating cash flow by quarter</div>
        <div class="chart-wrapper chart-wrapper--sm">
          <canvas ref="cashFlowChartCanvas"></canvas>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.rocketlab-page {
  min-height: 100vh;
  padding: 8.5rem 4rem 4rem;
  display: flex;
  justify-content: center;
}

.rocketlab-content {
  width: 100%;
  max-width: 720px;
}

.back-link {
  display: inline-block;
  font-family: "JetBrains Mono", monospace;
  font-size: 0.8rem;
  color: var(--text-light);
  text-decoration: none;
  margin-bottom: 2rem;
  transition: color 0.2s;
}

.back-link:hover {
  color: var(--blue-500);
}

.section-label {
  font-family: "JetBrains Mono", monospace;
  font-size: 0.78rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--blue-500);
  margin-bottom: 0.5rem;
}

.rocketlab-title {
  font-family: "DM Serif Display", serif;
  font-size: 2.6rem;
  color: var(--text-dark);
}

.rocketlab-ticker {
  font-family: "JetBrains Mono", monospace;
  font-size: 0.9rem;
  color: var(--text-light);
  margin-top: 0.3rem;
  margin-bottom: 2rem;
}

.revenue-chart-card {
  padding: 2rem 2.2rem;
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 16px;
  box-shadow: var(--shadow);
}

.revenue-chart-card + .revenue-chart-card {
  margin-top: 2rem;
}

.chart-title {
  font-family: "DM Serif Display", serif;
  font-size: 1.3rem;
  color: var(--text-dark);
  margin-bottom: 1.2rem;
}

.chart-subtitle {
  font-family: "JetBrains Mono", monospace;
  font-size: 0.78rem;
  letter-spacing: 0.02em;
  color: var(--text-light);
  margin-bottom: 0.6rem;
}

.chart-subtitle:not(:first-of-type) {
  margin-top: 1.8rem;
}

.chart-wrapper {
  position: relative;
  height: 320px;
}

.chart-wrapper--sm {
  height: 220px;
}

@media (max-width: 700px) {
  .rocketlab-page {
    padding: 7rem 1.5rem 2.5rem;
  }

  .revenue-chart-card {
    padding: 1.5rem 1.2rem;
  }

  .chart-wrapper {
    height: 260px;
  }

  .chart-wrapper--sm {
    height: 200px;
  }
}
</style>
