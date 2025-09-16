// This file has been deleted.
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Eye, Target, Users } from "lucide-react";
import { Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, XAxis, YAxis } from "recharts";

const competitorData = [
  { name: "WATI", mentions: 12, sentiment: "neutral", marketShare: 25 },
  { name: "Twilio", mentions: 8, sentiment: "positive", marketShare: 35 },
  { name: "Respond.io", mentions: 15, sentiment: "mixed", marketShare: 20 },
  { name: "Chatfuel", mentions: 6, sentiment: "negative", marketShare: 15 },
  { name: "Others", mentions: 4, sentiment: "mixed", marketShare: 5 }
];

const threadData = [
  { month: "Jan", yourMentions: 8, competitorMentions: 23 },
  { month: "Feb", yourMentions: 12, competitorMentions: 31 },
  { month: "Mar", yourMentions: 15, competitorMentions: 28 },
  { month: "Apr", yourMentions: 18, competitorMentions: 25 },
  { month: "May", yourMentions: 22, competitorMentions: 24 },
];

const COLORS = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))", "hsl(var(--chart-4))", "hsl(var(--chart-5))"];

export const CompetitorTracker = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="p-6 bg-card border-border">
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-foreground">Competitor Mentions</h3>
          <p className="text-sm text-muted-foreground">Track competitor visibility in your threads</p>
        </div>

        <div className="space-y-4 mb-6">
          {competitorData.map((competitor, index) => (
            <div key={competitor.name} className="flex items-center justify-between p-3 border border-border rounded-lg">
              <div className="flex items-center space-x-3">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: COLORS[index] }}
                />
                <span className="font-medium text-foreground">{competitor.name}</span>
                <Badge
                  variant={
                    competitor.sentiment === "positive" ? "default" :
                    competitor.sentiment === "negative" ? "destructive" : "secondary"
                  }
                  className={`text-xs ${
                    competitor.sentiment === "positive" ? "bg-success text-success-foreground" :
                    competitor.sentiment === "negative" ? "bg-destructive text-destructive-foreground" : ""
                  }`}
                >
                  {competitor.sentiment}
                </Badge>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-foreground">{competitor.mentions}</div>
                <div className="text-xs text-muted-foreground">mentions</div>
              </div>
            </div>
          ))}
        </div>

        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={competitorData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={80}
                dataKey="mentions"
                stroke="hsl(var(--border))"
                strokeWidth={2}
              >
                {competitorData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="p-6 bg-card border-border">
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-foreground">Mention Trends</h3>
          <p className="text-sm text-muted-foreground">Your visibility vs competitors over time</p>
        </div>

        <div className="h-64 mb-6">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={threadData}>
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
              <Bar dataKey="yourMentions" fill="hsl(var(--primary))" radius={[2, 2, 0, 0]} name="Your Mentions" />
              <Bar dataKey="competitorMentions" fill="hsl(var(--muted))" radius={[2, 2, 0, 0]} name="Competitor Mentions" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-3 gap-4 p-4 bg-muted/30 rounded-lg">
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Target className="h-4 w-4 text-primary mr-1" />
            </div>
            <div className="text-lg font-bold text-foreground">67%</div>
            <div className="text-xs text-muted-foreground">Win Rate</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Eye className="h-4 w-4 text-muted-foreground mr-1" />
            </div>
            <div className="text-lg font-bold text-foreground">156</div>
            <div className="text-xs text-muted-foreground">Thread Views</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Users className="h-4 w-4 text-muted-foreground mr-1" />
            </div>
            <div className="text-lg font-bold text-foreground">89</div>
            <div className="text-xs text-muted-foreground">Unique Users</div>
          </div>
        </div>
      </Card>
    </div>
  );
};
