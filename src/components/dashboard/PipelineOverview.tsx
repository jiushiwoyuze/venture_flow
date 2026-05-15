import { cn } from "@/lib/utils";

interface PipelineStage {
  name: string;
  count: number;
  value: string;
  color: string;
}

const stages: PipelineStage[] = [
  { name: "Lead", count: 24, value: "$12.4M", color: "bg-stage-lead" },
  { name: "Qualified", count: 18, value: "$8.2M", color: "bg-stage-qualified" },
  { name: "Proposal", count: 12, value: "$6.8M", color: "bg-stage-proposal" },
  { name: "Negotiation", count: 8, value: "$4.5M", color: "bg-stage-negotiation" },
  { name: "Closed", count: 5, value: "$3.2M", color: "bg-stage-closed" },
];

const totalDeals = stages.reduce((acc, stage) => acc + stage.count, 0);

export function PipelineOverview() {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-card">
      <h3 className="font-heading text-lg font-semibold text-foreground mb-4">
        Pipeline Overview
      </h3>
      
      {/* Visual Pipeline Bar */}
      <div className="flex h-3 rounded-full overflow-hidden bg-muted mb-6">
        {stages.map((stage, index) => (
          <div
            key={stage.name}
            className={cn("h-full transition-all duration-500", stage.color)}
            style={{
              width: `${(stage.count / totalDeals) * 100}%`,
              animationDelay: `${index * 100}ms`,
            }}
          />
        ))}
      </div>

      {/* Stage Details */}
      <div className="space-y-3">
        {stages.map((stage, index) => (
          <div
            key={stage.name}
            className="flex items-center justify-between animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-center gap-3">
              <div className={cn("h-3 w-3 rounded-full", stage.color)} />
              <span className="text-sm font-medium text-foreground">
                {stage.name}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">
                {stage.count} deals
              </span>
              <span className="text-sm font-semibold text-foreground w-20 text-right">
                {stage.value}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
