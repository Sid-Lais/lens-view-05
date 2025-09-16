// This file has been deleted.
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bell, Plus, Search } from "lucide-react";

export const DashboardHeader = () => {
  return (
    <header className="bg-dashboard-header border-b border-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Reddit Comment Management</h1>
            <p className="text-sm text-muted-foreground">Manage all your Reddit content and engagement</p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Select category"
              className="pl-10 bg-background border-border"
            />
          </div>

          <Button variant="outline" size="sm">
            <Bell className="h-4 w-4" />
          </Button>

          <Button size="sm" className="bg-primary hover:bg-primary/90">
            <Plus className="h-4 w-4 mr-2" />
            Add New Comment
          </Button>
        </div>
      </div>
    </header>
  );
};
