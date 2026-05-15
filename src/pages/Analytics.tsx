import { MainLayout } from "@/components/layout/MainLayout";
import { PerformanceChart } from "@/components/analytics/PerformanceChart";
import { FundMetrics } from "@/components/analytics/FundMetrics";
import { StatCard } from "@/components/dashboard/StatCard";
import { Button } from "@/components/ui/button";
import { Download, Calendar, TrendingUp, DollarSign, PieChart, BarChart3 } from "lucide-react";

const Analytics = () => {
  return (
    <MainLayout>
      {/* Toolbar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="border-border">
            <Calendar className="h-4 w-4 mr-2" />
            Last 12 months
          </Button>
        </div>
        <Button variant="outline" className="border-border">
          <Download className="h-4 w-4 mr-2" />
          Export Report
        </Button>
      </div>

      {/* Fund Metrics */}
      <div className="mb-6">
        <FundMetrics />
      </div>

      {/* Performance Chart */}
      <div className="mb-6">
        <PerformanceChart />
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="AUM"
          value="$245M"
          change={{ value: 18.5, label: "YoY growth" }}
          icon={DollarSign}
          variant="primary"
        />
        <StatCard
          title="Portfolio Companies"
          value="34"
          change={{ value: 6, label: "new this year" }}
          icon={PieChart}
          variant="success"
        />
        <StatCard
          title="Avg. Deal Size"
          value="$7.2M"
          change={{ value: 12.3, label: "vs last fund" }}
          icon={BarChart3}
          variant="default"
        />
      </div>
    </MainLayout>
  );
};

export default Analytics;
