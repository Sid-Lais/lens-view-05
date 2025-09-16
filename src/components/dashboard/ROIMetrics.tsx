import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Users, TrendingUp, Award, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Area, AreaChart } from "recharts";

const roiData = [
  { month: "Jan", leads: 4, conversions: 1, revenue: 2400 },
  { month: "Feb", leads: 7, conversions: 2, revenue: 4800 },
  { month: "Mar", leads: 12, conversions: 4, revenue: 9600 },
  { month: "Apr", leads: 15, conversions: 5, revenue: 12000 },
  { month: "May", leads: 18, conversions: 7, revenue: 16800 }
];

const influenceScore = 78;
const lastMonthScore = 65;
const scoreChange = influenceScore - lastMonthScore;

export const ROIMetrics = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Influence Score Card */}
      <Card className="p-6 bg-card border-border">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-foreground">Influence Score</h3>
          <p className="text-sm text-muted-foreground">Blended engagement metric</p>
        </div>

        <div className="text-center mb-6">
          <div className="relative inline-block">
            <div className="text-6xl font-bold text-foreground">{influenceScore}</div>
            <div className="text-lg text-muted-foreground">/100</div>
            <Badge 
              variant={scoreChange > 0 ? "default" : "destructive"}
              className={`absolute -top-2 -right-8 ${
                scoreChange > 0 ? "bg-success text-success-foreground" : "bg-destructive text-destructive-foreground"
              }`}
            >
              {scoreChange > 0 ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
              {Math.abs(scoreChange)}
            </Badge>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Survival Rate</span>
            <span className="font-medium text-foreground">85%</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Avg Engagement</span>
            <span className="font-medium text-foreground">12.3</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Subreddit Weight</span>
            <span className="font-medium text-foreground">4.2x</span>
          </div>
        </div>
      </Card>

      {/* Business Metrics */}
      <Card className="p-6 bg-card border-border">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-foreground">Business Impact</h3>
          <p className="text-sm text-muted-foreground">Revenue attribution from Reddit</p>
        </div>

        <div className="space-y-4 mb-6">
          <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4 text-primary" />
              <span className="text-sm text-muted-foreground">Total Leads</span>
            </div>
            <span className="text-lg font-bold text-foreground">56</span>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4 text-success" />
              <span className="text-sm text-muted-foreground">Conversions</span>
            </div>
            <span className="text-lg font-bold text-foreground">19</span>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-4 w-4 text-chart-3" />
              <span className="text-sm text-muted-foreground">Revenue</span>
            </div>
            <span className="text-lg font-bold text-foreground">$45.6K</span>
          </div>
        </div>

        <div className="text-center p-3 border border-border rounded-lg">
          <div className="text-sm text-muted-foreground">Conversion Rate</div>
          <div className="text-2xl font-bold text-primary">33.9%</div>
        </div>
      </Card>

      {/* Revenue Trend */}
      <Card className="p-6 bg-card border-border">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-foreground">Revenue Trend</h3>
          <p className="text-sm text-muted-foreground">Monthly performance tracking</p>
        </div>

        <div className="h-48 mb-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={roiData}>
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--chart-3))" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="hsl(var(--chart-3))" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="month" 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="hsl(var(--chart-3))"
                strokeWidth={2}
                fill="url(#revenueGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-lg font-bold text-foreground">$16.8K</div>
            <div className="text-xs text-muted-foreground">This Month</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-success">+40%</div>
            <div className="text-xs text-muted-foreground">Growth Rate</div>
          </div>
        </div>
      </Card>
    </div>
  );
};