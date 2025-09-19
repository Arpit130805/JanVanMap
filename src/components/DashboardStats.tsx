import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartSkeleton } from "@/components/ui/chart-skeleton";
import { Badge } from "@/components/ui/badge";
import { 
  TreePine, 
  Users, 
  FileCheck, 
  Clock, 
  XCircle, 
  TrendingUp,
  MapPin,
  Leaf
} from "lucide-react";

const stats = [
  {
    title: "Total FRA Claims",
    value: "24,576",
    change: "+12.5%",
    trend: "up",
    icon: FileCheck,
    color: "primary"
  },
  {
    title: "Approved Claims",
    value: "18,234",
    change: "+8.2%",
    trend: "up",
    icon: TreePine,
    color: "approved",
    percentage: "74.2%"
  },
  {
    title: "Pending Reviews",
    value: "4,896",
    change: "-3.1%",
    trend: "down",
    icon: Clock,
    color: "pending",
    percentage: "19.9%"
  },
  {
    title: "Rejected Claims",
    value: "1,446",
    change: "+1.8%",
    trend: "up",
    icon: XCircle,
    color: "rejected",
    percentage: "5.9%"
  },
  {
    title: "Beneficiary Families",
    value: "156,780",
    change: "+15.3%",
    trend: "up",
    icon: Users,
    color: "accent"
  },
  {
    title: "Forest Area (Hectares)",
    value: "2.34M",
    change: "+2.1%",
    trend: "up",
    icon: Leaf,
    color: "primary"
  },
  {
    title: "Villages Covered",
    value: "8,945",
    change: "+6.7%",
    trend: "up",
    icon: MapPin,
    color: "secondary"
  },
  {
    title: "Success Rate",
    value: "74.2%",
    change: "+4.3%",
    trend: "up",
    icon: TrendingUp,
    color: "approved"
  }
];

import React from "react";

export const DashboardStats = () => {
  // Simulate loading state for demo; replace with real loading logic as needed
  const [loading, setLoading] = React.useState(true);
  React.useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(t);
  }, []);
  const getIconColor = (color: string) => {
    switch (color) {
      case "approved":
        return "text-[hsl(var(--approved-green))]";
      case "pending":
        return "text-[hsl(var(--pending-yellow))]";
      case "rejected":
        return "text-[hsl(var(--rejected-red))]";
      case "accent":
        return "text-accent";
      case "secondary":
        return "text-secondary-foreground";
      default:
        return "text-primary";
    }
  };

  const getBadgeColor = (color: string) => {
    switch (color) {
      case "approved":
        return "status-indicator-approved";
      case "pending":
        return "status-indicator-pending";
      case "rejected":
        return "status-indicator-rejected";
      default:
        return "";
    }
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {Array.from({ length: 4 }).map((_, i) => (
          <ChartSkeleton key={i} height={120} />
        ))}
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card 
            key={stat.title} 
            className="claim-card animate-fade-in"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <Icon className={`h-5 w-5 ${getIconColor(stat.color)}`} />
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  {stat.percentage && (
                    <Badge 
                      className={`mt-1 text-xs ${getBadgeColor(stat.color)}`}
                      variant="secondary"
                    >
                      {stat.percentage}
                    </Badge>
                  )}
                </div>
                <div className="flex items-center text-xs">
                  <TrendingUp 
                    className={`h-3 w-3 mr-1 ${
                      stat.trend === "up" 
                        ? "text-[hsl(var(--approved-green))]" 
                        : "text-[hsl(var(--rejected-red))]"
                    }`} 
                  />
                  <span 
                    className={
                      stat.trend === "up" 
                        ? "text-[hsl(var(--approved-green))]" 
                        : "text-[hsl(var(--rejected-red))]"
                    }
                  >
                    {stat.change}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};