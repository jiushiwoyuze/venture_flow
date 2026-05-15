import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Upload, Database, FileSpreadsheet, CheckCircle2, AlertCircle, Clock } from "lucide-react";

const uploads = [
  { id: 1, name: "Q3 2024 Performance.xlsx", fund: "Growth Fund I", status: "Completed", date: "Dec 10, 2024" },
  { id: 2, name: "Benchmark Data Oct 2024.csv", fund: "All Funds", status: "Processing", date: "Dec 12, 2024" },
  { id: 3, name: "Q3 NAV Calculations.xlsx", fund: "Seed Fund I", status: "Completed", date: "Dec 8, 2024" },
  { id: 4, name: "Portfolio Valuations.xlsx", fund: "Growth Fund II", status: "Failed", date: "Dec 5, 2024" },
];

const statusIcons = {
  Completed: <CheckCircle2 className="h-4 w-4 text-success" />,
  Processing: <Clock className="h-4 w-4 text-warning" />,
  Failed: <AlertCircle className="h-4 w-4 text-destructive" />,
};

export default function DataManagement() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-heading text-2xl font-bold text-foreground">Data Management</h1>
            <p className="text-sm text-muted-foreground">Upload and manage fund performance data</p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5 text-primary" />
                Upload Performance Data
              </CardTitle>
              <CardDescription>
                Upload Excel or CSV files containing fund performance, NAV, or benchmark data
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border p-8 transition-colors hover:border-primary/50">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <FileSpreadsheet className="h-6 w-6 text-primary" />
                </div>
                <p className="mt-4 text-sm font-medium">Drag and drop files here</p>
                <p className="mt-1 text-xs text-muted-foreground">or click to browse</p>
                <Button className="mt-4" variant="outline">
                  Select Files
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5 text-primary" />
                Data Sources
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Performance Data</span>
                  <Badge>4 funds</Badge>
                </div>
                <Progress value={100} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Benchmark Data</span>
                  <Badge variant="secondary">3 benchmarks</Badge>
                </div>
                <Progress value={75} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>NAV History</span>
                  <Badge variant="outline">Q3 2024</Badge>
                </div>
                <Progress value={90} className="h-2" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Uploads</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {uploads.map((upload) => (
                <div
                  key={upload.id}
                  className="flex items-center justify-between rounded-lg border border-border p-3"
                >
                  <div className="flex items-center gap-3">
                    <FileSpreadsheet className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">{upload.name}</p>
                      <p className="text-xs text-muted-foreground">{upload.fund}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-muted-foreground">{upload.date}</span>
                    <div className="flex items-center gap-1">
                      {statusIcons[upload.status as keyof typeof statusIcons]}
                      <span className="text-xs">{upload.status}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
