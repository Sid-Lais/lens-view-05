// This file has been deleted.
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Edit, ExternalLink, Eye, MoreHorizontal, Trash2 } from "lucide-react";

const redditData = [
  {
    id: 1,
    category: "Competitor Targeting",
    targetedSubreddit: "r/MarketingAutomation",
    title: "Best WhatsApp Automation Tools you've ...",
    redditPostUrl: "Post Link",
    commentApprovalStatus: "Approved",
    textOfEngagement: "We recently helped a client set up WhatsApp...",
    datePublished: "08/09/2025",
    customerComments: "",
    publishedLink: "View Link",
    redditUsername: "SidLab351",
    postedCommentStatus: "Live"
  },
  {
    id: 2,
    category: "Competitor Targeting",
    targetedSubreddit: "r/webdeveloperjobs",
    title: "Connect Botpress to WATI for WhatsApp ...",
    redditPostUrl: "Post Link",
    commentApprovalStatus: "Approved",
    textOfEngagement: "I've used WATI before, honestly only pick it if you...",
    datePublished: "08/09/2025",
    customerComments: "",
    publishedLink: "View Link",
    redditUsername: "SidLab351",
    postedCommentStatus: "Live"
  },
  {
    id: 3,
    category: "Competitor Targeting",
    targetedSubreddit: "r/whatsapp",
    title: "Is there anyone using Respond.io? App to...",
    redditPostUrl: "Post Link",
    commentApprovalStatus: "Approved",
    textOfEngagement: "I've been using Respond.io for over a year and...",
    datePublished: "08/09/2025",
    customerComments: "",
    publishedLink: "View Link",
    redditUsername: "SidLab351",
    postedCommentStatus: "Removed"
  },
  {
    id: 4,
    category: "Competitor Targeting",
    targetedSubreddit: "r/software",
    title: "Good communication platform for a start-...",
    redditPostUrl: "Post Link",
    commentApprovalStatus: "Approved",
    textOfEngagement: "Considering your scale and list of required features...",
    datePublished: "05/09/2025",
    customerComments: "I Noticed that there's a deleted on the thread, does this mean the post deleted already? & Added think that the engagement text, we could respond on this comment about Trengo and Response (the two paragraph) will appear below each",
    publishedLink: "View Link",
    redditUsername: "SidLab351",
    postedCommentStatus: "Comment Under Approval"
  }
];

export const RedditTable = () => {
  return (
    <Card className="bg-card border-border">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">My Comment (12)</h3>
          </div>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <span>All Status</span>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Category</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Targeted Subreddit</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Title</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Reddit Post URL</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Comment Approval Status</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Text of engagement</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Date published</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Customer Comments</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Published Link</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Reddit Username</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Posted Comment Status</th>
              <th className="text-left p-3 text-xs font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {redditData.map((row) => (
              <tr key={row.id} className="border-b border-border hover:bg-accent/30 transition-colors">
                <td className="p-3">
                  <span className="text-xs text-foreground">{row.category}</span>
                </td>
                <td className="p-3">
                  <span className="text-xs font-medium text-primary">{row.targetedSubreddit}</span>
                </td>
                <td className="p-3 max-w-[200px]">
                  <span className="text-xs text-foreground truncate block">{row.title}</span>
                </td>
                <td className="p-3">
                  <Button variant="link" size="sm" className="h-auto p-0 text-xs text-primary">
                    <ExternalLink className="h-3 w-3 mr-1" />
                    {row.redditPostUrl}
                  </Button>
                </td>
                <td className="p-3">
                  <Badge
                    variant="secondary"
                    className="text-xs bg-success/10 text-success border-success/20"
                  >
                    {row.commentApprovalStatus}
                  </Badge>
                </td>
                <td className="p-3 max-w-[250px]">
                  <span className="text-xs text-muted-foreground truncate block">{row.textOfEngagement}</span>
                </td>
                <td className="p-3">
                  <span className="text-xs text-muted-foreground">{row.datePublished}</span>
                </td>
                <td className="p-3 max-w-[200px]">
                  <span className="text-xs text-muted-foreground truncate block">{row.customerComments}</span>
                </td>
                <td className="p-3">
                  <Button variant="link" size="sm" className="h-auto p-0 text-xs text-primary">
                    <ExternalLink className="h-3 w-3 mr-1" />
                    {row.publishedLink}
                  </Button>
                </td>
                <td className="p-3">
                  <span className="text-xs text-foreground">{row.redditUsername}</span>
                </td>
                <td className="p-3">
                  <Badge
                    variant={row.postedCommentStatus === "Live" ? "default" : row.postedCommentStatus === "Removed" ? "destructive" : "secondary"}
                    className={`text-xs ${
                      row.postedCommentStatus === "Live"
                        ? "bg-success text-success-foreground"
                        : row.postedCommentStatus === "Removed"
                        ? "bg-destructive text-destructive-foreground"
                        : "bg-warning/10 text-warning border-warning/20"
                    }`}
                  >
                    {row.postedCommentStatus}
                  </Badge>
                </td>
                <td className="p-3">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                        <MoreHorizontal className="h-3 w-3" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-32">
                      <DropdownMenuItem>
                        <Eye className="h-3 w-3 mr-2" />
                        View
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Edit className="h-3 w-3 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="h-3 w-3 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};
