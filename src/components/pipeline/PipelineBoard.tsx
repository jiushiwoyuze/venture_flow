import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { MoreHorizontal, DollarSign, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Deal {
  id: string;
  name: string;
  company: string;
  value: string;
  date: string;
}

interface Stage {
  id: string;
  title: string;
  color: string;
  deals: Deal[];
}

const initialStages: Stage[] = [
  {
    id: "lead",
    title: "Lead",
    color: "bg-stage-lead",
    deals: [
      { id: "d1", name: "Series A Round", company: "TechStart Inc", value: "$5M", date: "Dec 20" },
      { id: "d2", name: "Seed Investment", company: "AI Ventures", value: "$2M", date: "Dec 22" },
    ],
  },
  {
    id: "qualified",
    title: "Qualified",
    color: "bg-stage-qualified",
    deals: [
      { id: "d3", name: "Growth Fund", company: "Retail Corp", value: "$8M", date: "Dec 18" },
    ],
  },
  {
    id: "proposal",
    title: "Proposal",
    color: "bg-stage-proposal",
    deals: [
      { id: "d4", name: "Series B", company: "FinTech Labs", value: "$15M", date: "Dec 15" },
      { id: "d5", name: "Bridge Round", company: "HealthAI", value: "$3M", date: "Dec 17" },
    ],
  },
  {
    id: "negotiation",
    title: "Negotiation",
    color: "bg-stage-negotiation",
    deals: [
      { id: "d6", name: "Expansion Fund", company: "CloudScale", value: "$12M", date: "Dec 10" },
    ],
  },
  {
    id: "closed",
    title: "Closed Won",
    color: "bg-stage-closed",
    deals: [
      { id: "d7", name: "Series C", company: "DataPlatform", value: "$25M", date: "Dec 5" },
    ],
  },
];

export function PipelineBoard() {
  const [stages, setStages] = useState(initialStages);

  const onDragEnd = (result: any) => {
    const { source, destination } = result;

    if (!destination) return;

    if (source.droppableId === destination.droppableId && source.index === destination.index) {
      return;
    }

    const sourceStage = stages.find((s) => s.id === source.droppableId);
    const destStage = stages.find((s) => s.id === destination.droppableId);

    if (!sourceStage || !destStage) return;

    const sourceDeals = [...sourceStage.deals];
    const [movedDeal] = sourceDeals.splice(source.index, 1);

    if (source.droppableId === destination.droppableId) {
      sourceDeals.splice(destination.index, 0, movedDeal);
      setStages(
        stages.map((s) =>
          s.id === source.droppableId ? { ...s, deals: sourceDeals } : s
        )
      );
    } else {
      const destDeals = [...destStage.deals];
      destDeals.splice(destination.index, 0, movedDeal);
      setStages(
        stages.map((s) => {
          if (s.id === source.droppableId) return { ...s, deals: sourceDeals };
          if (s.id === destination.droppableId) return { ...s, deals: destDeals };
          return s;
        })
      );
    }
  };

  const getStageTotal = (deals: Deal[]) => {
    return deals.reduce((acc, deal) => {
      const value = parseFloat(deal.value.replace(/[$M]/g, ""));
      return acc + value;
    }, 0);
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {stages.map((stage) => (
          <div
            key={stage.id}
            className="flex-shrink-0 w-72 rounded-xl border border-border bg-card/50"
          >
            {/* Stage Header */}
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className={cn("h-3 w-3 rounded-full", stage.color)} />
                  <h3 className="font-heading font-semibold text-foreground">
                    {stage.title}
                  </h3>
                </div>
                <span className="text-sm text-muted-foreground">
                  {stage.deals.length}
                </span>
              </div>
              <p className="text-sm font-medium text-primary">
                ${getStageTotal(stage.deals)}M total
              </p>
            </div>

            {/* Stage Content */}
            <Droppable droppableId={stage.id}>
              {(provided, snapshot) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className={cn(
                    "p-2 min-h-[200px] transition-colors",
                    snapshot.isDraggingOver && "bg-muted/50"
                  )}
                >
                  {stage.deals.map((deal, index) => (
                    <Draggable key={deal.id} draggableId={deal.id} index={index}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className={cn(
                            "p-4 mb-2 rounded-lg border border-border bg-card shadow-sm transition-all",
                            snapshot.isDragging && "shadow-elevated rotate-2"
                          )}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="font-medium text-foreground text-sm">
                              {deal.name}
                            </h4>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-6 w-6 -mr-2 -mt-1"
                            >
                              <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                            </Button>
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">
                            {deal.company}
                          </p>
                          <div className="flex items-center justify-between text-xs">
                            <span className="flex items-center gap-1 text-primary font-medium">
                              <DollarSign className="h-3 w-3" />
                              {deal.value}
                            </span>
                            <span className="flex items-center gap-1 text-muted-foreground">
                              <Calendar className="h-3 w-3" />
                              {deal.date}
                            </span>
                          </div>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </div>
        ))}
      </div>
    </DragDropContext>
  );
}
