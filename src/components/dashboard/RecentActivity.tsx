import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface Activity {
  id: string;
  user: {
    name: string;
    avatar?: string;
    initials: string;
  };
  action: string;
  target: string;
  time: string;
  type: "deal" | "contact" | "email" | "document";
}

const mockActivities: Activity[] = [
  {
    id: "1",
    user: { name: "Sarah Chen", initials: "SC" },
    action: "moved deal",
    target: "Series A - Acme Corp",
    time: "2 min ago",
    type: "deal",
  },
  {
    id: "2",
    user: { name: "Michael Ross", initials: "MR" },
    action: "added contact",
    target: "James Wilson (Sequoia)",
    time: "15 min ago",
    type: "contact",
  },
  {
    id: "3",
    user: { name: "Emily Davis", initials: "ED" },
    action: "sent campaign",
    target: "Q4 Investor Update",
    time: "1 hour ago",
    type: "email",
  },
  {
    id: "4",
    user: { name: "David Kim", initials: "DK" },
    action: "uploaded to data room",
    target: "Fund III Deck.pdf",
    time: "3 hours ago",
    type: "document",
  },
];

const typeColors = {
  deal: "bg-stage-negotiation/20 text-primary",
  contact: "bg-stage-lead/20 text-stage-lead",
  email: "bg-stage-proposal/20 text-stage-proposal",
  document: "bg-stage-qualified/20 text-stage-qualified",
};

export function RecentActivity() {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-card">
      <h3 className="font-heading text-lg font-semibold text-foreground mb-4">
        Recent Activity
      </h3>
      <div className="space-y-4">
        {mockActivities.map((activity, index) => (
          <div
            key={activity.id}
            className="flex items-start gap-3 animate-slide-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <Avatar className="h-9 w-9 border border-border">
              <AvatarImage src={activity.user.avatar} />
              <AvatarFallback className="bg-muted text-xs font-medium">
                {activity.user.initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground">
                <span className="font-medium">{activity.user.name}</span>{" "}
                <span className="text-muted-foreground">{activity.action}</span>{" "}
                <span
                  className={cn(
                    "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium",
                    typeColors[activity.type]
                  )}
                >
                  {activity.target}
                </span>
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {activity.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
