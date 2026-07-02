import { StatCard } from "@/features/reports/shared/components/stat-card";
import { SplitStatCard } from "@/features/reports/shared/components/split-stat-card";
import { PieChart } from "@/features/reports/shared/components/pie-chart";
import {
  TOP_METRICS,
  MIDDLE_METRICS,
  ChartsData,
} from "./constants/constants";


export function CentralDashboardPage() {
  return (
    <div className="flex flex-col gap-3">
      {/* Top Metrics Row */}
      <div className="grid grid-cols-5 gap-3">
        {TOP_METRICS.map((metric, idx) => (
          <StatCard
            key={idx}
            label={metric.label}
            value={metric.value}
            className="h-[90px]"
          />
        ))}
      </div>

      {/* Middle Metrics Row */}
      <div className="grid grid-cols-3 gap-3">
        {MIDDLE_METRICS.map((metric, idx) => {
          if (metric.type === "split" && metric.stats) {
            return (
              <SplitStatCard
                key={idx}
                stats={metric.stats}
                className="h-[90px]"
              />
            );
          }
          return (
            <StatCard
              key={idx}
              label={metric.label!}
              value={metric.value!}
              className="h-[90px]"
            />
          );
        })}
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-3 gap-3 mt-2">
        {ChartsData.map((chart) => (
          <PieChart key={chart.id} {...chart} />
        ))}
      </div>
    </div>
  );
}
