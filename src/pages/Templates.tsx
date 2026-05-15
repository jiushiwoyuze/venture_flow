import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Plus, Search, FileText, Copy, Edit, Trash2 } from "lucide-react";

const templates = [
  { id: 1, name: "LP Quarterly Update", category: "Newsletter", lastModified: "Dec 10, 2024", uses: 12 },
  { id: 2, name: "Fund Launch Announcement", category: "Announcement", lastModified: "Dec 5, 2024", uses: 3 },
  { id: 3, name: "Meeting Follow-up", category: "Outreach", lastModified: "Nov 28, 2024", uses: 45 },
  { id: 4, name: "Capital Call Notice", category: "Legal", lastModified: "Nov 20, 2024", uses: 8 },
  { id: 5, name: "Performance Report", category: "Newsletter", lastModified: "Nov 15, 2024", uses: 24 },
  { id: 6, name: "Investor Onboarding", category: "Onboarding", lastModified: "Nov 10, 2024", uses: 15 },
];

const categoryColors = {
  Newsletter: "default",
  Announcement: "secondary",
  Outreach: "outline",
  Legal: "destructive",
  Onboarding: "default",
} as const;

export default function Templates() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-heading text-2xl font-bold text-foreground">Email Templates</h1>
            <p className="text-sm text-muted-foreground">Create and manage reusable email templates</p>
          </div>
          <Button className="gradient-primary shadow-glow">
            <Plus className="mr-2 h-4 w-4" />
            Create Template
          </Button>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search templates..." className="pl-9" />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {templates.map((template) => (
            <Card key={template.id} className="group transition-all hover:shadow-lg hover:border-primary/20">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <FileText className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{template.name}</CardTitle>
                      <p className="text-xs text-muted-foreground">Modified {template.lastModified}</p>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant={categoryColors[template.category as keyof typeof categoryColors]}>
                      {template.category}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{template.uses} uses</span>
                  </div>
                  <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Copy className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
