import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, TrendingDown, DollarSign, Calendar, Users, FileText, BarChart3 } from "lucide-react";
import { PerformanceChart } from "@/components/analytics/PerformanceChart";

const funds = [
  { id: 1, name: "Growth Fund I", vintage: 2019, aum: "$250M", irr: 28.5, tvpi: 2.1, dpi: 0.8, status: "Active" },
  { id: 2, name: "Growth Fund II", vintage: 2021, aum: "$400M", irr: 18.2, tvpi: 1.4, dpi: 0.2, status: "Active" },
  { id: 3, name: "Seed Fund I", vintage: 2020, aum: "$75M", irr: 32.1, tvpi: 2.8, dpi: 1.2, status: "Active" },
  { id: 4, name: "Opportunity Fund", vintage: 2022, aum: "$150M", irr: 12.5, tvpi: 1.2, dpi: 0.0, status: "Deploying" },
];

export default function Funds() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-heading text-2xl font-bold text-foreground">Fund Overview</h1>
            <p className="text-sm text-muted-foreground">Performance analytics and fund details</p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {funds.map((fund) => (
            <Card key={fund.id} className="cursor-pointer transition-all hover:shadow-lg hover:border-primary/20">
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-base">{fund.name}</CardTitle>
                  <Badge variant={fund.status === "Active" ? "default" : "secondary"}>{fund.status}</Badge>
                </div>
                <p className="text-xs text-muted-foreground">Vintage {fund.vintage}</p>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">AUM</span>
                  <span className="font-semibold">{fund.aum}</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-lg bg-muted/50 p-2">
                    <p className="text-xs text-muted-foreground">IRR</p>
                    <p className={`text-sm font-bold ${fund.irr > 20 ? "text-success" : "text-foreground"}`}>
                      {fund.irr}%
                    </p>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-2">
                    <p className="text-xs text-muted-foreground">TVPI</p>
                    <p className="text-sm font-bold">{fund.tvpi}x</p>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-2">
                    <p className="text-xs text-muted-foreground">DPI</p>
                    <p className="text-sm font-bold">{fund.dpi}x</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="performance" className="space-y-4">
          <TabsList>
            <TabsTrigger value="performance">
              <BarChart3 className="mr-2 h-4 w-4" />
              Performance
            </TabsTrigger>
            <TabsTrigger value="newsletter">
              <FileText className="mr-2 h-4 w-4" />
              Newsletter
            </TabsTrigger>
            <TabsTrigger value="investors">
              <Users className="mr-2 h-4 w-4" />
              Investors
            </TabsTrigger>
          </TabsList>
          <TabsContent value="performance">
            <PerformanceChart />
          </TabsContent>
          <TabsContent value="newsletter">
            <Card>
              <CardHeader>
                <CardTitle>Fund Newsletter</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Newsletter content and history will appear here.</p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="investors">
            <Card>
              <CardHeader>
                <CardTitle>Fund Investors</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Investor list and commitments will appear here.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}
