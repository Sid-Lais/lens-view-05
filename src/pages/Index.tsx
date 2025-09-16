import { Sidebar } from "@/components/dashboard/Sidebar";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { RedditTable } from "@/components/dashboard/RedditTable";
import { MessageSquare, CheckCircle, Clock, AlertCircle } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-dashboard-bg">
      <div className="flex">
        <Sidebar />
        
        <div className="flex-1 flex flex-col">
          <DashboardHeader />
          
          <main className="flex-1 p-6 space-y-6">
            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricCard
                title="Total Comments"
                value="12"
                changeLabel="comments posted"
                icon={<MessageSquare className="h-5 w-5 text-primary" />}
              />
              <MetricCard
                title="Approved"
                value="12"
                changeLabel="comments approved"
                icon={<CheckCircle className="h-5 w-5 text-success" />}
              />
              <MetricCard
                title="Live Comments"
                value="9"
                changeLabel="currently live"
                icon={<CheckCircle className="h-5 w-5 text-success" />}
              />
              <MetricCard
                title="Under Review"
                value="1"
                changeLabel="awaiting approval"
                icon={<Clock className="h-5 w-5 text-warning" />}
              />
            </div>

            {/* Reddit Comments Table */}
            <RedditTable />
          </main>
        </div>
      </div>
    </div>
  );
};

export default Index;
