import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Building2, Plus, Search, MapPin, Users, DollarSign } from "lucide-react";

const firms = [
  { id: 1, name: "Sequoia Capital", location: "Menlo Park, CA", aum: "$85B", contacts: 12, status: "Active" },
  { id: 2, name: "Andreessen Horowitz", location: "Menlo Park, CA", aum: "$35B", contacts: 8, status: "Active" },
  { id: 3, name: "Accel Partners", location: "Palo Alto, CA", aum: "$15B", contacts: 5, status: "Prospect" },
  { id: 4, name: "Benchmark", location: "San Francisco, CA", aum: "$4B", contacts: 3, status: "Active" },
  { id: 5, name: "Greylock Partners", location: "Menlo Park, CA", aum: "$5B", contacts: 4, status: "Inactive" },
];

export default function Firms() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-heading text-2xl font-bold text-foreground">Investor Firms</h1>
            <p className="text-sm text-muted-foreground">Manage firm-level details and relationships</p>
          </div>
          <Button className="gradient-primary shadow-glow">
            <Plus className="mr-2 h-4 w-4" />
            Add Firm
          </Button>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search firms..." className="pl-9" />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {firms.map((firm) => (
            <Card key={firm.id} className="group cursor-pointer transition-all hover:shadow-lg hover:border-primary/20">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Building2 className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{firm.name}</CardTitle>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        {firm.location}
                      </div>
                    </div>
                  </div>
                  <Badge variant={firm.status === "Active" ? "default" : firm.status === "Prospect" ? "secondary" : "outline"}>
                    {firm.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <DollarSign className="h-4 w-4" />
                    <span>AUM: {firm.aum}</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>{firm.contacts} contacts</span>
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
