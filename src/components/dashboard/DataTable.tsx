import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Eye, Edit, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const tableData = [
  { 
    id: 1, 
    source: "Google Ads", 
    category: "Paid Search", 
    visitors: 12543, 
    conversions: 892, 
    status: "Active",
    date: "2024-01-15" 
  },
  { 
    id: 2, 
    source: "Facebook", 
    category: "Social Media", 
    visitors: 8932, 
    conversions: 654, 
    status: "Active",
    date: "2024-01-14" 
  },
  { 
    id: 3, 
    source: "Email Campaign", 
    category: "Email Marketing", 
    visitors: 5621, 
    conversions: 423, 
    status: "Paused",
    date: "2024-01-13" 
  },
  { 
    id: 4, 
    source: "LinkedIn Ads", 
    category: "Professional", 
    visitors: 3245, 
    conversions: 234, 
    status: "Active",
    date: "2024-01-12" 
  },
  { 
    id: 5, 
    source: "Organic Search", 
    category: "SEO", 
    visitors: 15678, 
    conversions: 1203, 
    status: "Active",
    date: "2024-01-11" 
  },
];

export const DataTable = () => {
  return (
    <Card className="bg-card border-border">
      <div className="p-6 border-b border-border">
        <h3 className="text-lg font-semibold text-foreground">Traffic Sources</h3>
        <p className="text-sm text-muted-foreground">Performance by acquisition channel</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Source</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Category</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Visitors</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Conversions</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Date</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tableData.map((row) => (
              <tr key={row.id} className="border-b border-border hover:bg-accent/50 transition-colors">
                <td className="p-4">
                  <div className="font-medium text-foreground">{row.source}</div>
                </td>
                <td className="p-4">
                  <span className="text-sm text-muted-foreground">{row.category}</span>
                </td>
                <td className="p-4">
                  <span className="text-sm font-medium text-foreground">{row.visitors.toLocaleString()}</span>
                </td>
                <td className="p-4">
                  <span className="text-sm font-medium text-foreground">{row.conversions.toLocaleString()}</span>
                </td>
                <td className="p-4">
                  <Badge 
                    variant={row.status === "Active" ? "default" : "secondary"}
                    className={row.status === "Active" ? "bg-success text-success-foreground" : ""}
                  >
                    {row.status}
                  </Badge>
                </td>
                <td className="p-4">
                  <span className="text-sm text-muted-foreground">{row.date}</span>
                </td>
                <td className="p-4">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};