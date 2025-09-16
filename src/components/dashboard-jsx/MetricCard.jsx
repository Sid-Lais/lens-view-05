import { Badge } from "@/components/ui-jsx/badge";
import { Card } from "@/components/ui-jsx/card";
import { cn } from "@/lib/utils";
import { TrendingDown, TrendingUp } from "lucide-react";

export function MetricCard({ title, value, change, changeLabel, icon }) {
  const isPositive = change ? change > 0 : true;
  return (
    <Card className="p-6 bg-card border-border">
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 bg-primary/10 rounded-lg">
          {icon}
        </div>
        {change !== undefined && (
          <Badge
            variant="secondary"
            className={cn(
              "flex items-center space-x-1",
              isPositive ? "text-success bg-success/10" : "text-destructive bg-destructive/10"
            )}
          >
            {isPositive ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}
            <span>{Math.abs(change)}%</span>
          </Badge>
        )}
      </div>
      <div>
        <h3 className="text-2xl font-bold text-foreground mb-1">{value}</h3>
        <p className="text-sm text-muted-foreground">{title}</p>
        <p className="text-xs text-muted-foreground mt-1">{changeLabel}</p>
      </div>
    </Card>
  );
}
