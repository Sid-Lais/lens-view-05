import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, MessageSquare, ThumbsUp, Users, Clock } from "lucide-react";

const engagementData = [
  {
    subreddit: "r/MarketingAutomation", 
    comments: 8,
    avgUpvotes: 12.3,
    avgReplies: 3.2,
    avgKarma: 45,
    responseTime: "2.3h",
    trend: "up"
  },
  {
    subreddit: "r/webdeveloperjobs",
    comments: 4, 
    avgUpvotes: 8.1,
    avgReplies: 1.8,
    avgKarma: 28,
    responseTime: "4.1h",
    trend: "down"
  },
  {
    subreddit: "r/whatsapp",
    comments: 6,
    avgUpvotes: 15.7,
    avgReplies: 4.1, 
    avgKarma: 62,
    responseTime: "1.8h",
    trend: "up"
  },
  {
    subreddit: "r/software",
    comments: 3,
    avgUpvotes: 6.2,
    avgReplies: 2.3,
    avgKarma: 19,
    responseTime: "6.2h", 
    trend: "neutral"
  }
];

export const EngagementMetrics = () => {
  return (
    <Card className="p-6 bg-card border-border">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">Engagement Per Subreddit</h3>
        <p className="text-sm text-muted-foreground">Performance breakdown by community</p>
      </div>

      <div className="space-y-4">
        {engagementData.map((item, index) => (
          <div 
            key={item.subreddit} 
            className="group p-4 border border-border rounded-lg hover:bg-accent/30 hover:shadow-lg hover:border-accent/50 transition-all duration-300 ease-out hover:scale-[1.02] animate-fade-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <span className="font-medium text-primary group-hover:text-primary/80 transition-colors duration-200">{item.subreddit}</span>
                <Badge 
                  variant="secondary" 
                  className="text-xs transform group-hover:scale-105 transition-transform duration-200"
                >
                  {item.comments} comments
                </Badge>
              </div>
              <Badge 
                variant={item.trend === "up" ? "default" : item.trend === "down" ? "destructive" : "secondary"}
                className={`transform group-hover:scale-105 transition-all duration-200 ${
                  item.trend === "up" 
                    ? "bg-success text-success-foreground" 
                    : item.trend === "down"
                    ? "bg-destructive text-destructive-foreground" 
                    : "bg-muted text-muted-foreground"
                }`}
              >
                <span className="inline-block group-hover:animate-pulse">
                  {item.trend === "up" ? "↗" : item.trend === "down" ? "↘" : "→"}
                </span> Trend
              </Badge>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center group-hover:transform group-hover:translateY-[-2px] transition-all duration-300">
                <div className="flex items-center justify-center mb-1">
                  <ThumbsUp className="h-4 w-4 text-muted-foreground mr-1 group-hover:text-primary/70 transition-colors duration-200" />
                </div>
                <div className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-200">{item.avgUpvotes}</div>
                <div className="text-xs text-muted-foreground">Avg Upvotes</div>
              </div>
              
              <div className="text-center group-hover:transform group-hover:translateY-[-2px] transition-all duration-300 delay-75">
                <div className="flex items-center justify-center mb-1">
                  <MessageSquare className="h-4 w-4 text-muted-foreground mr-1 group-hover:text-primary/70 transition-colors duration-200" />
                </div>
                <div className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-200">{item.avgReplies}</div>
                <div className="text-xs text-muted-foreground">Avg Replies</div>
              </div>
              
              <div className="text-center group-hover:transform group-hover:translateY-[-2px] transition-all duration-300 delay-150">
                <div className="flex items-center justify-center mb-1">
                  <TrendingUp className="h-4 w-4 text-muted-foreground mr-1 group-hover:text-primary/70 transition-colors duration-200" />
                </div>
                <div className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-200">{item.avgKarma}</div>
                <div className="text-xs text-muted-foreground">Karma Gain</div>
              </div>
              
              <div className="text-center group-hover:transform group-hover:translateY-[-2px] transition-all duration-300 delay-200">
                <div className="flex items-center justify-center mb-1">
                  <Clock className="h-4 w-4 text-muted-foreground mr-1 group-hover:text-primary/70 transition-colors duration-200" />
                </div>
                <div className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-200">{item.responseTime}</div>
                <div className="text-xs text-muted-foreground">Response Time</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-muted/30 rounded-lg">
        <div className="text-center">
          <div className="text-2xl font-bold text-foreground">10.8</div>
          <div className="text-sm text-muted-foreground">Overall Avg Upvotes</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-foreground">2.9</div>
          <div className="text-sm text-muted-foreground">Overall Avg Replies</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-foreground">38.5</div>
          <div className="text-sm text-muted-foreground">Overall Karma Gain</div>
        </div>
      </div>
    </Card>
  );
};