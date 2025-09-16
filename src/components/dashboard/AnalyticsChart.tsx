// This file has been deleted.
import { Card } from "@/components/ui/card";
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, XAxis, YAxis } from "recharts";

const data = [
  { name: "Jan", visitors: 4000, conversions: 2400, revenue: 2400 },
  { name: "Feb", visitors: 3000, conversions: 1398, revenue: 2210 },
  { name: "Mar", visitors: 2000, conversions: 9800, revenue: 2290 },
  { name: "Apr", visitors: 2780, conversions: 3908, revenue: 2000 },
  { name: "May", visitors: 1890, conversions: 4800, revenue: 2181 },
  { name: "Jun", visitors: 2390, conversions: 3800, revenue: 2500 },
  { name: "Jul", visitors: 3490, conversions: 4300, revenue: 2100 },
];

interface AnalyticsChartProps {
  title: string;
  type?: "line" | "bar";
  dataKey: string;
  color?: string;
}

export const AnalyticsChart = ({ title, type = "line", dataKey, color = "hsl(var(--chart-1))" }: AnalyticsChartProps) => {
  return (
    <Card className="p-6 bg-card border-border">
      <h3 className="text-lg font-semibold text-foreground mb-6">{title}</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          {type === "line" ? (
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
              />
              <Line
                type="monotone"
                dataKey={dataKey}
                stroke={color}
                strokeWidth={3}
                dot={{ fill: color, strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: color, strokeWidth: 2 }}
              />
            </LineChart>
          ) : (
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
              />
              <Bar dataKey={dataKey} fill={color} radius={[4, 4, 0, 0]} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
