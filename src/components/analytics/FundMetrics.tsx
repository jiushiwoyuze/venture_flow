import { cn } from "@/lib/utils";

interface Metric {
  label: string;
  value: string;
  description: string;
  trend?: "up" | "down" | "neutral";
}

const metrics: Metric[] = [
  { label: "IRR", value: "28.4%", description: "Net Internal Rate of Return", trend: "up" },
  { label: "TVPI", value: "2.8x", description: "Total Value to Paid-In", trend: "up" },
  { label: "DPI", value: "1.2x", description: "Distributions to Paid-In", trend: "neutral" },
  { label: "RVPI", value: "1.6x", description: "Residual Value to Paid-In", trend: "up" },
];

export function FundMetrics() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {metrics.map((metric, index) => (
        <div
          key={metric.label}
          className="rounded-xl border border-border bg-card p-5 shadow-card animate-slide-up"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-muted-foreground">
              {metric.label}
            </span>
            {metric.trend && (
              <span
                className={cn(
                  "text-xs font-medium px-2 py-0.5 rounded-full",
                  metric.trend === "up" && "bg-success/10 text-success",
                  metric.trend === "down" && "bg-destructive/10 text-destructive",
                  metric.trend === "neutral" && "bg-muted text-muted-foreground"
                )}
              >
                {metric.trend === "up" ? "↑" : metric.trend === "down" ? "↓" : "→"}
              </span>
            )}
          </div>
          <p className="font-heading text-2xl font-bold text-foreground mb-1">
            {metric.value}
          </p>
          <p className="text-xs text-muted-foreground">{metric.description}</p>
        </div>
      ))}
    </div>
  );
}
