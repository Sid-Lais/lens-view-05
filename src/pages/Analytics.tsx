// This file has been deleted.
import { CommentFunnel } from "@/components/dashboard/CommentFunnel";
import { CompetitorTracker } from "@/components/dashboard/CompetitorTracker";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { EngagementMetrics } from "@/components/dashboard/EngagementMetrics";
import { ROIMetrics } from "@/components/dashboard/ROIMetrics";
import { Sidebar } from "@/components/dashboard/Sidebar";

const Analytics = () => {
  return (
    <div className="min-h-screen bg-dashboard-bg">
      <div className="flex">
        <Sidebar />

        <div className="flex-1 flex flex-col">
          <DashboardHeader />

          <main className="flex-1 p-6 space-y-6">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-foreground mb-2">Reddit Analytics Deep Dive</h1>
              <p className="text-muted-foreground">Comprehensive performance insights and business metrics</p>
            </div>

            {/* Comment Pipeline Funnel */}
            <CommentFunnel />

            {/* Engagement Metrics */}
            <EngagementMetrics />

            {/* Competitor Analysis */}
            <CompetitorTracker />

            {/* ROI & Business Metrics */}
            <ROIMetrics />
          </main>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
