import {
  Area,
  AreaChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const data = [
  { month: "Jan", value: 120, benchmark: 100 },
  { month: "Feb", value: 135, benchmark: 105 },
  { month: "Mar", value: 128, benchmark: 110 },
  { month: "Apr", value: 155, benchmark: 115 },
  { month: "May", value: 172, benchmark: 120 },
  { month: "Jun", value: 168, benchmark: 125 },
  { month: "Jul", value: 185, benchmark: 130 },
  { month: "Aug", value: 198, benchmark: 135 },
  { month: "Sep", value: 210, benchmark: 140 },
  { month: "Oct", value: 225, benchmark: 145 },
  { month: "Nov", value: 238, benchmark: 150 },
  { month: "Dec", value: 252, benchmark: 155 },
];

export function PerformanceChart() {
  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-card">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-heading text-lg font-semibold text-foreground">
            Fund Performance
          </h3>
          <p className="text-sm text-muted-foreground">
            YTD returns vs benchmark
          </p>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-primary" />
            <span className="text-sm text-muted-foreground">Fund III</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-muted-foreground/50" />
            <span className="text-sm text-muted-foreground">S&P 500</span>
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(173 80% 40%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(173 80% 40%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="hsl(222 30% 22%)"
            vertical={false}
          />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "hsl(215 20% 65%)", fontSize: 12 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "hsl(215 20% 65%)", fontSize: 12 }}
            tickFormatter={(value) => `${value}%`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(222 47% 14%)",
              border: "1px solid hsl(222 30% 22%)",
              borderRadius: "8px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
            }}
            labelStyle={{ color: "hsl(210 40% 98%)" }}
            itemStyle={{ color: "hsl(210 40% 98%)" }}
          />
          <Area
            type="monotone"
            dataKey="benchmark"
            stroke="hsl(215 20% 45%)"
            strokeWidth={2}
            fill="transparent"
            dot={false}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="hsl(173 80% 40%)"
            strokeWidth={2}
            fill="url(#colorValue)"
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
