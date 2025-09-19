import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Brain, 
  TrendingUp, 
  Users, 
  Leaf, 
  Droplets,
  Home,
  ArrowRight,
  Target,
  Lightbulb,
  Award
} from "lucide-react";

const aiInsights = [
  {
    id: 1,
    title: "PM-KISAN Scheme Matching",
    description: "1,234 FRA holders eligible for PM-KISAN benefits",
    confidence: 94,
    priority: "high",
    category: "scheme-matching",
    beneficiaries: "1,234",
    potentialImpact: "₹2.47 Cr annually",
    icon: Award
  },
  {
    id: 2,
    title: "Bamboo Harvesting Opportunity",
    description: "Sustainable bamboo cultivation can increase income by 20%",
    confidence: 87,
    priority: "medium",
    category: "livelihood",
    beneficiaries: "856",
    potentialImpact: "₹1.8 Cr revenue",
    icon: Leaf
  },
  {
    id: 3,
    title: "Water Conservation Projects",
    description: "Jal Jeevan Mission implementation needed in 45 villages",
    confidence: 91,
    priority: "high",
    category: "infrastructure",
    beneficiaries: "12,567",
    potentialImpact: "100% water coverage",
    icon: Droplets
  },
  {
    id: 4,
    title: "Housing Under PMAY",
    description: "FRA holders eligible for Pradhan Mantri Awas Yojana",
    confidence: 78,
    priority: "medium",
    category: "housing",
    beneficiaries: "567",
    potentialImpact: "567 new homes",
    icon: Home
  }
];

const predictionMetrics = [
  { name: "Claim Approval Rate", current: 74.2, predicted: 78.5, trend: "up" },
  { name: "Scheme Enrollment", current: 45.3, predicted: 62.1, trend: "up" },
  { name: "Income Improvement", current: 12.8, predicted: 18.4, trend: "up" },
  { name: "Forest Conservation", current: 89.2, predicted: 91.7, trend: "up" }
];

export const AIInsights = () => {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "status-indicator-rejected";
      case "medium": return "status-indicator-pending";
      case "low": return "status-indicator-approved";
      default: return "";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "scheme-matching": return Award;
      case "livelihood": return Leaf;
      case "infrastructure": return Droplets;
      case "housing": return Home;
      default: return Lightbulb;
    }
  };

  return (
    <div className="space-y-6">
      {/* AI Insights Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Brain className="h-6 w-6 text-primary" />
            AI-Powered Insights & Recommendations
          </h2>
          <p className="text-muted-foreground mt-1">
            Smart recommendations for government schemes and sustainable development
          </p>
        </div>
        <Button className="gradient-government text-white">
          <Target className="h-4 w-4 mr-2" />
          View All Insights
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* AI Recommendations */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-accent" />
                Priority Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {aiInsights.map((insight, index) => {
                const Icon = insight.icon;
                return (
                  <div 
                    key={insight.id}
                    className="claim-card animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-muted">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{insight.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            {insight.description}
                          </p>
                        </div>
                      </div>
                      <Badge className={getPriorityColor(insight.priority)}>
                        {insight.priority}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 mb-3">
                      <div className="text-center">
                        <div className="text-sm font-medium text-primary">
                          {insight.beneficiaries}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Beneficiaries
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm font-medium text-accent">
                          {insight.potentialImpact}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Impact
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm font-medium text-[hsl(var(--approved-green))]">
                          {insight.confidence}%
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Confidence
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">
                          AI Confidence:
                        </span>
                        <Progress 
                          value={insight.confidence} 
                          className="w-20 h-2"
                        />
                      </div>
                      <Button variant="outline" size="sm">
                        Implement
                        <ArrowRight className="h-3 w-3 ml-1" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>

        {/* Prediction Metrics */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Performance Predictions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {predictionMetrics.map((metric, index) => (
                <div 
                  key={metric.name}
                  className="space-y-2 animate-fade-in"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">{metric.name}</span>
                    <div className="flex items-center gap-1 text-xs">
                      <TrendingUp className="h-3 w-3 text-[hsl(var(--approved-green))]" />
                      <span className="text-[hsl(var(--approved-green))]">
                        +{(metric.predicted - metric.current).toFixed(1)}%
                      </span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Current: {metric.current}%</span>
                      <span>Predicted: {metric.predicted}%</span>
                    </div>
                    <Progress value={metric.current} className="h-2" />
                    <Progress 
                      value={metric.predicted} 
                      className="h-1 opacity-50" 
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Community Impact
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-center py-4">
                <div className="text-3xl font-bold text-primary mb-1">
                  2.4M+
                </div>
                <div className="text-sm text-muted-foreground">
                  Tribal people served
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="p-3 rounded-lg bg-muted/50">
                  <div className="text-lg font-semibold text-accent">
                    67%
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Income Growth
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-muted/50">
                  <div className="text-lg font-semibold text-[hsl(var(--approved-green))]">
                    89%
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Satisfaction
                  </div>
                </div>
              </div>

              <Button variant="outline" size="sm" className="w-full">
                View Detailed Report
                <ArrowRight className="h-3 w-3 ml-1" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};