import { MainLayout } from "@/components/layout/MainLayout";
import { StatCard } from "@/components/dashboard/StatCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import {
  Plus,
  Mail,
  Send,
  Users,
  Eye,
  MousePointer,
  MoreHorizontal,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Campaign {
  id: string;
  name: string;
  status: "sent" | "scheduled" | "draft";
  recipients: number;
  sent: number;
  opened: number;
  clicked: number;
  date: string;
}

const campaigns: Campaign[] = [
  {
    id: "1",
    name: "Q4 Investor Update",
    status: "sent",
    recipients: 245,
    sent: 245,
    opened: 198,
    clicked: 67,
    date: "Dec 15, 2024",
  },
  {
    id: "2",
    name: "Fund III Capital Call",
    status: "sent",
    recipients: 120,
    sent: 120,
    opened: 115,
    clicked: 89,
    date: "Dec 10, 2024",
  },
  {
    id: "3",
    name: "Holiday Greetings",
    status: "scheduled",
    recipients: 500,
    sent: 0,
    opened: 0,
    clicked: 0,
    date: "Dec 23, 2024",
  },
  {
    id: "4",
    name: "New Fund Announcement",
    status: "draft",
    recipients: 0,
    sent: 0,
    opened: 0,
    clicked: 0,
    date: "-",
  },
];

const statusStyles = {
  sent: "bg-success/10 text-success border-success/20",
  scheduled: "bg-warning/10 text-warning border-warning/20",
  draft: "bg-muted text-muted-foreground border-border",
};

const Campaigns = () => {
  const totalSent = campaigns.reduce((acc, c) => acc + c.sent, 0);
  const totalOpened = campaigns.reduce((acc, c) => acc + c.opened, 0);
  const totalClicked = campaigns.reduce((acc, c) => acc + c.clicked, 0);

  return (
    <MainLayout>
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="Total Campaigns"
          value={campaigns.length}
          icon={Mail}
          variant="default"
        />
        <StatCard
          title="Emails Sent"
          value={totalSent.toLocaleString()}
          icon={Send}
          variant="primary"
        />
        <StatCard
          title="Open Rate"
          value={`${Math.round((totalOpened / totalSent) * 100)}%`}
          icon={Eye}
          variant="success"
        />
        <StatCard
          title="Click Rate"
          value={`${Math.round((totalClicked / totalSent) * 100)}%`}
          icon={MousePointer}
          variant="warning"
        />
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="border-border">
            All Campaigns
          </Badge>
          <Badge variant="outline" className="border-border cursor-pointer hover:bg-muted">
            Sent
          </Badge>
          <Badge variant="outline" className="border-border cursor-pointer hover:bg-muted">
            Scheduled
          </Badge>
          <Badge variant="outline" className="border-border cursor-pointer hover:bg-muted">
            Drafts
          </Badge>
        </div>
        <Button className="gradient-primary text-primary-foreground shadow-glow">
          <Plus className="h-4 w-4 mr-2" />
          Create Campaign
        </Button>
      </div>

      {/* Campaigns Table */}
      <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="text-muted-foreground font-medium">
                Campaign
              </TableHead>
              <TableHead className="text-muted-foreground font-medium">
                Status
              </TableHead>
              <TableHead className="text-muted-foreground font-medium">
                Recipients
              </TableHead>
              <TableHead className="text-muted-foreground font-medium">
                Performance
              </TableHead>
              <TableHead className="text-muted-foreground font-medium">
                Date
              </TableHead>
              <TableHead className="text-muted-foreground font-medium text-right">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {campaigns.map((campaign, index) => (
              <TableRow
                key={campaign.id}
                className="border-border hover:bg-muted/50 cursor-pointer animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <span className="font-medium text-foreground">
                      {campaign.name}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={cn("capitalize", statusStyles[campaign.status])}
                  >
                    {campaign.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="h-4 w-4" />
                    {campaign.recipients || "-"}
                  </div>
                </TableCell>
                <TableCell>
                  {campaign.status === "sent" ? (
                    <div className="w-32">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-muted-foreground">Opened</span>
                        <span className="text-foreground font-medium">
                          {Math.round((campaign.opened / campaign.sent) * 100)}%
                        </span>
                      </div>
                      <Progress
                        value={(campaign.opened / campaign.sent) * 100}
                        className="h-1.5"
                      />
                    </div>
                  ) : (
                    <span className="text-muted-foreground">-</span>
                  )}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {campaign.date}
                </TableCell>
                <TableCell>
                  <div className="flex items-center justify-end">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground"
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </MainLayout>
  );
};

export default Campaigns;
