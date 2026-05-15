import { MainLayout } from "@/components/layout/MainLayout";
import { StatCard } from "@/components/dashboard/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, TrendingUp, DollarSign, Building2, BarChart3, FolderOpen } from "lucide-react";
import { PerformanceChart } from "@/components/analytics/PerformanceChart";

const Index = () => {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-heading text-2xl font-bold text-foreground">Firm & Fund Overview</h1>
          <p className="text-sm text-muted-foreground">Welcome to the VentureFlow Investor Portal</p>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total AUM"
            value="$875M"
            change={{ value: 12.5, label: "vs last quarter" }}
            icon={DollarSign}
            variant="primary"
          />
          <StatCard
            title="Active Funds"
            value="4"
            icon={TrendingUp}
            variant="success"
          />
          <StatCard
            title="Portfolio Companies"
            value="34"
            change={{ value: 6, label: "new this year" }}
            icon={Building2}
            variant="default"
          />
          <StatCard
            title="LP Investors"
            value="127"
            change={{ value: 8.2, label: "vs last year" }}
            icon={Users}
            variant="warning"
          />
        </div>

        {/* Fund Overview Cards */}
        <div>
          <h2 className="font-heading text-lg font-semibold text-foreground mb-4">Active Funds</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              { name: "Growth Fund I", vintage: 2019, aum: "$250M", irr: 28.5, status: "Active" },
              { name: "Growth Fund II", vintage: 2021, aum: "$400M", irr: 18.2, status: "Active" },
              { name: "Seed Fund I", vintage: 2020, aum: "$75M", irr: 32.1, status: "Active" },
              { name: "Opportunity Fund", vintage: 2022, aum: "$150M", irr: 12.5, status: "Deploying" },
            ].map((fund) => (
              <Card key={fund.name} className="cursor-pointer transition-all hover:shadow-lg hover:border-primary/20">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-base">{fund.name}</CardTitle>
                    <Badge variant={fund.status === "Active" ? "default" : "secondary"}>{fund.status}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">Vintage {fund.vintage}</p>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">AUM</span>
                    <span className="font-semibold">{fund.aum}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm mt-1">
                    <span className="text-muted-foreground">Net IRR</span>
                    <span className={`font-semibold ${fund.irr > 20 ? "text-success" : "text-foreground"}`}>
                      {fund.irr}%
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Performance Chart */}
        <PerformanceChart />

        {/* Quick Links */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="cursor-pointer transition-all hover:shadow-lg hover:border-primary/20">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <BarChart3 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">View Analytics</h3>
                <p className="text-sm text-muted-foreground">Detailed performance metrics</p>
              </div>
            </CardContent>
          </Card>
          <Card className="cursor-pointer transition-all hover:shadow-lg hover:border-primary/20">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <FolderOpen className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Data Room</h3>
                <p className="text-sm text-muted-foreground">Access fund documents</p>
              </div>
            </CardContent>
          </Card>
          <Card className="cursor-pointer transition-all hover:shadow-lg hover:border-primary/20">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Contact Team</h3>
                <p className="text-sm text-muted-foreground">Reach out to investor relations</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
};

export default Index;
