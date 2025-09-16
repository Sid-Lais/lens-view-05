// This file has been deleted.
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, TrendingDown, TrendingUp } from "lucide-react";

const funnelData = [
  { stage: "Submitted", count: 45, percentage: 100, color: "hsl(var(--chart-1))" },
  { stage: "Approved", count: 42, percentage: 93.3, color: "hsl(var(--chart-2))" },
  { stage: "Live", count: 38, percentage: 84.4, color: "hsl(var(--chart-3))" },
  { stage: "Still Active", count: 34, percentage: 75.6, color: "hsl(var(--success))" },
];

export const CommentFunnel = () => {
  return (
    <Card className="p-6 bg-card border-border">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">Comment Pipeline Funnel</h3>
        <p className="text-sm text-muted-foreground">Track conversion at each moderation stage</p>
      </div>

      <div className="space-y-4">
        {funnelData.map((item, index) => (
          <div key={item.stage} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="font-medium text-foreground">{item.stage}</span>
                {index < funnelData.length - 1 && (
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                )}
              </div>
              <div className="text-right">
                <span className="text-lg font-bold text-foreground">{item.count}</span>
                <span className="text-sm text-muted-foreground ml-2">({item.percentage.toFixed(1)}%)</span>
              </div>
            </div>

            <div className="relative">
              <Progress value={item.percentage} className="h-2" />
              <div
                className="absolute top-0 left-0 h-2 rounded-full transition-all duration-300"
                style={{
                  width: `${item.percentage}%`,
                  backgroundColor: item.color
                }}
              />
            </div>

            {index < funnelData.length - 1 && (
              <div className="flex items-center space-x-1 text-xs">
                {funnelData[index + 1].percentage < item.percentage ? (
                  <TrendingDown className="h-3 w-3 text-destructive" />
                ) : (
                  <TrendingUp className="h-3 w-3 text-success" />
                )}
                <span className="text-muted-foreground">
                  {Math.abs(item.percentage - funnelData[index + 1].percentage).toFixed(1)}% drop
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-muted/30 rounded-lg">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Overall Survival Rate</span>
          <span className="font-semibold text-foreground">75.6%</span>
        </div>
        <div className="flex items-center justify-between text-sm mt-1">
          <span className="text-muted-foreground">Moderation Approval Rate</span>
          <span className="font-semibold text-success">93.3%</span>
        </div>
      </div>
    </Card>
  );
};
