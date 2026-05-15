import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, Calendar, Clock, User } from "lucide-react";

const tasks = [
  { id: 1, title: "Follow up with Sequoia re: Fund V allocation", priority: "High", dueDate: "Today", assignee: "John", completed: false },
  { id: 2, title: "Prepare Q3 performance report", priority: "High", dueDate: "Tomorrow", assignee: "Sarah", completed: false },
  { id: 3, title: "Send LP update newsletter", priority: "Medium", dueDate: "Dec 18", assignee: "John", completed: false },
  { id: 4, title: "Schedule call with Accel Partners", priority: "Medium", dueDate: "Dec 20", assignee: "Mike", completed: true },
  { id: 5, title: "Update data room documents", priority: "Low", dueDate: "Dec 22", assignee: "Sarah", completed: false },
  { id: 6, title: "Review campaign metrics", priority: "Low", dueDate: "Dec 25", assignee: "John", completed: true },
];

const priorityColors = {
  High: "destructive",
  Medium: "default",
  Low: "secondary",
} as const;

export default function Tasks() {
  const pendingTasks = tasks.filter((t) => !t.completed);
  const completedTasks = tasks.filter((t) => t.completed);

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-heading text-2xl font-bold text-foreground">Tasks & Agenda</h1>
            <p className="text-sm text-muted-foreground">Track your to-dos and upcoming activities</p>
          </div>
          <Button className="gradient-primary shadow-glow">
            <Plus className="mr-2 h-4 w-4" />
            Add Task
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Clock className="h-5 w-5 text-primary" />
                Pending ({pendingTasks.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {pendingTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-start gap-3 rounded-lg border border-border p-3 transition-colors hover:bg-muted/50"
                >
                  <Checkbox className="mt-0.5" />
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium">{task.title}</p>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <Badge variant={priorityColors[task.priority]}>{task.priority}</Badge>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {task.dueDate}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {task.assignee}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg text-muted-foreground">
                Completed ({completedTasks.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {completedTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-start gap-3 rounded-lg border border-border p-3 opacity-60"
                >
                  <Checkbox checked className="mt-0.5" />
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium line-through">{task.title}</p>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {task.dueDate}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {task.assignee}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
