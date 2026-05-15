import { MainLayout } from "@/components/layout/MainLayout";
import { PipelineBoard } from "@/components/pipeline/PipelineBoard";
import { Button } from "@/components/ui/button";
import { Plus, Filter, LayoutGrid, List } from "lucide-react";

const Pipeline = () => {
  return (
    <MainLayout>
      {/* Toolbar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="border-border bg-muted">
            <LayoutGrid className="h-4 w-4 mr-2" />
            Board
          </Button>
          <Button variant="ghost" size="sm">
            <List className="h-4 w-4 mr-2" />
            List
          </Button>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="icon" className="border-border">
            <Filter className="h-4 w-4" />
          </Button>
          <Button className="gradient-primary text-primary-foreground shadow-glow">
            <Plus className="h-4 w-4 mr-2" />
            Add Deal
          </Button>
        </div>
      </div>

      {/* Pipeline Board */}
      <PipelineBoard />
    </MainLayout>
  );
};

export default Pipeline;
