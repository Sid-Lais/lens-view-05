import { 
  MessageSquare, 
  Users, 
  TrendingUp, 
  Settings, 
  PieChart, 
  Activity,
  Calendar,
  Target,
  FileText,
  BarChart3
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const sidebarItems = [
  { icon: BarChart3, label: "Dashboard", isActive: true, href: "/" },
  { icon: TrendingUp, label: "Analytics", isActive: false, href: "/analytics" },
  { icon: MessageSquare, label: "Reddit Posts" },
  { icon: MessageSquare, label: "Reddit Comments" },
  { icon: Users, label: "Communities" },
  { icon: Target, label: "Categories" },
  { icon: Calendar, label: "Schedule" },
  { icon: FileText, label: "Templates" },
  { icon: Settings, label: "Settings" },
];

export const Sidebar = () => {
  return (
    <div className="w-64 bg-dashboard-sidebar border-r border-border h-full flex flex-col">
      <div className="p-6 border-b border-border">
        <h1 className="text-xl font-bold text-foreground">Reddit Comment Management</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage all your Reddit content and engagement</p>
      </div>
      
      <nav className="flex-1 p-4 space-y-1">
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          const isClickable = item.href;
          
          if (isClickable) {
            return (
              <a 
                key={item.label}
                href={item.href}
                className={cn(
                  "w-full justify-start text-left font-medium flex items-center px-3 py-2 rounded-md transition-colors",
                  item.isActive 
                    ? "bg-primary text-primary-foreground" 
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                )}
              >
                <Icon className="mr-3 h-4 w-4" />
                {item.label}
              </a>
            );
          }
          
          return (
            <Button
              key={item.label}
              variant={item.isActive ? "secondary" : "ghost"}
              className={cn(
                "w-full justify-start text-left font-medium",
                item.isActive 
                  ? "bg-primary text-primary-foreground" 
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              )}
            >
              <Icon className="mr-3 h-4 w-4" />
              {item.label}
            </Button>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <span className="text-xs font-semibold text-primary-foreground">JD</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground">John Doe</p>
            <p className="text-xs text-muted-foreground">Admin</p>
          </div>
        </div>
      </div>
    </div>
  );
};