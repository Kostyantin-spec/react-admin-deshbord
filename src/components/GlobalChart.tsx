import Chart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";
import { merge } from "lodash";

import { useGlobalProvider } from "../hooks";

export const GlobalChart = ({ options, series, type }: Props) => {
  const { isDarkTheme } = useGlobalProvider();

  const defautChartOptions: ApexOptions = {
    colors: ["#bd7651"],
    chart: {
      toolbar: { show: false },
      sparkline: { enabled: true },
    },
    xaxis: {
      labels: {
        show: false,
        style: { colors: isDarkTheme ? "#ffffff" : "#1e1e1e" },
      },
      axisBorder: { show: false },
      axisTicks: { show: false },
      crosshairs: { show: false },
      tooltip: { enabled: false },
    },
    yaxis: {
      show: false,
      labels: { style: { colors: isDarkTheme ? "#ffffff" : "#1e1e1e" } },
    },
    grid: { show: false },
    tooltip: { shared: false, cssClass: "text-dark" },
    dataLabels: { enabled: false },
    stroke: { curve: "straight", width: 1 },
    markers: { size: 3, hover: { size: 6 } },
    legend: { labels: { colors: isDarkTheme ? "#ffffff" : "#1e1e1e" } },
  };

  return (
    <Chart
      options={merge(defautChartOptions, options)}
      series={series}
      type={type}
    />
  );
};

type Props = {
  series: ApexAxisChartSeries | ApexAxisChartSeries;
  options?: ApexOptions;
  type?:
    | "area"
    | "line"
    | "bar"
    | "pie"
    | "donut"
    | "radialBar"
    | "scatter"
    | "bubble"
    | "heatmap"
    | "candlestick"
    | "boxPlot"
    | "radar"
    | "polarArea"
    | "rangeBar"
    | "rangeArea"
    | "treemap"
    | undefined;
};
