import { MainLayout } from "@/components/layout/MainLayout";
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
import {
  Plus,
  Upload,
  FileText,
  FolderOpen,
  Download,
  MoreHorizontal,
  Lock,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface DataRoomItem {
  id: string;
  name: string;
  type: "folder" | "file";
  size?: string;
  lastModified: string;
  sharedWith: number;
  permissions: "public" | "restricted" | "private";
}

const items: DataRoomItem[] = [
  {
    id: "1",
    name: "Fund III Documents",
    type: "folder",
    lastModified: "2 hours ago",
    sharedWith: 45,
    permissions: "restricted",
  },
  {
    id: "2",
    name: "Investor Presentations",
    type: "folder",
    lastModified: "1 day ago",
    sharedWith: 120,
    permissions: "public",
  },
  {
    id: "3",
    name: "Q3 2024 Report.pdf",
    type: "file",
    size: "2.4 MB",
    lastModified: "3 days ago",
    sharedWith: 85,
    permissions: "restricted",
  },
  {
    id: "4",
    name: "LP Agreement Template.docx",
    type: "file",
    size: "156 KB",
    lastModified: "1 week ago",
    sharedWith: 12,
    permissions: "private",
  },
  {
    id: "5",
    name: "Due Diligence",
    type: "folder",
    lastModified: "2 weeks ago",
    sharedWith: 8,
    permissions: "private",
  },
  {
    id: "6",
    name: "Fund Performance Deck.pptx",
    type: "file",
    size: "8.7 MB",
    lastModified: "5 days ago",
    sharedWith: 95,
    permissions: "restricted",
  },
];

const permissionStyles = {
  public: "bg-success/10 text-success border-success/20",
  restricted: "bg-warning/10 text-warning border-warning/20",
  private: "bg-destructive/10 text-destructive border-destructive/20",
};

const DataRoom = () => {
  return (
    <MainLayout>
      {/* Toolbar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <FolderOpen className="h-4 w-4" />
          <span>Root</span>
          <span>/</span>
          <span className="text-foreground font-medium">All Files</span>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="border-border">
            <Upload className="h-4 w-4 mr-2" />
            Upload
          </Button>
          <Button className="gradient-primary text-primary-foreground shadow-glow">
            <Plus className="h-4 w-4 mr-2" />
            New Folder
          </Button>
        </div>
      </div>

      {/* Files Table */}
      <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="text-muted-foreground font-medium">
                Name
              </TableHead>
              <TableHead className="text-muted-foreground font-medium">
                Size
              </TableHead>
              <TableHead className="text-muted-foreground font-medium">
                Modified
              </TableHead>
              <TableHead className="text-muted-foreground font-medium">
                Access
              </TableHead>
              <TableHead className="text-muted-foreground font-medium text-right">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item, index) => (
              <TableRow
                key={item.id}
                className="border-border hover:bg-muted/50 cursor-pointer animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <TableCell>
                  <div className="flex items-center gap-3">
                    {item.type === "folder" ? (
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <FolderOpen className="h-5 w-5 text-primary" />
                      </div>
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                        <FileText className="h-5 w-5 text-muted-foreground" />
                      </div>
                    )}
                    <span className="font-medium text-foreground">
                      {item.name}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {item.size || "-"}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {item.lastModified}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="outline"
                      className={cn(
                        "capitalize",
                        permissionStyles[item.permissions]
                      )}
                    >
                      {item.permissions === "private" && (
                        <Lock className="h-3 w-3 mr-1" />
                      )}
                      {item.permissions}
                    </Badge>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {item.sharedWith}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-primary"
                    >
                      <Download className="h-4 w-4" />
                    </Button>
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

export default DataRoom;
