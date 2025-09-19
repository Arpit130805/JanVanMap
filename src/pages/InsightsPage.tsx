import { FRAHeader } from "@/components/FRAHeader";
import { AIInsights } from "@/components/AIInsights";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Brain, 
  Target, 
  TrendingUp, 
  Zap,
  BarChart3,
  PieChart,
  Activity,
  ArrowRight,
  Lightbulb,
  Award,
  Users,
  MapPin
} from "lucide-react";

const schemeRecommendations = [
  {
    scheme: "PM-KISAN",
    eligibleFamilies: 1234,
    estimatedBenefit: "₹2.47 Cr",
    confidence: 94,
    implementation: "Ready",
    region: "Madhya Pradesh"
  },
  {
    scheme: "Pradhan Mantri Awas Yojana",
    eligibleFamilies: 567,
    estimatedBenefit: "₹85.05 Cr",
    confidence: 82,
    implementation: "Assessment Required",
    region: "Odisha"
  },
  {
    scheme: "Jal Jeevan Mission",
    eligibleFamilies: 2345,
    estimatedBenefit: "100% Water Coverage",
    confidence: 91,
    implementation: "Survey Complete",
    region: "Tripura"
  }
];

const developmentGaps = [
  { category: "Healthcare", gap: 67, priority: "High", villages: 234 },
  { category: "Education", gap: 45, priority: "Medium", villages: 189 },
  { category: "Connectivity", gap: 78, priority: "High", villages: 345 },
  { category: "Banking", gap: 34, priority: "Low", villages: 123 }
];

const InsightsPage = () => {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High": return "status-indicator-rejected";
      case "Medium": return "status-indicator-pending";
      case "Low": return "status-indicator-approved";
      default: return "";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <FRAHeader />
      
      <main className="container px-4 py-8">
        {/* Page Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
                <Brain className="h-8 w-8 text-primary" />
                AI Insights & Decision Support
              </h1>
              <p className="text-muted-foreground">
                Smart analytics and recommendations for targeted government interventions
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge className="status-indicator-approved">
                <Activity className="h-3 w-3 mr-1" />
                AI Active
              </Badge>
              <Button className="gradient-government text-white">
                <Target className="h-4 w-4 mr-2" />
                Generate Report
              </Button>
            </div>
          </div>
        </div>

        <Tabs defaultValue="ai-recommendations" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="ai-recommendations" className="flex items-center gap-2">
              <Lightbulb className="h-4 w-4" />
              AI Recommendations
            </TabsTrigger>
            <TabsTrigger value="scheme-matching" className="flex items-center gap-2">
              <Award className="h-4 w-4" />
              Scheme Matching
            </TabsTrigger>
            <TabsTrigger value="gap-analysis" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Gap Analysis
            </TabsTrigger>
            <TabsTrigger value="predictions" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Predictions
            </TabsTrigger>
          </TabsList>

          <TabsContent value="ai-recommendations" className="space-y-6">
            <AIInsights />
          </TabsContent>

          <TabsContent value="scheme-matching" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-accent" />
                  Government Scheme Auto-Matching
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {schemeRecommendations.map((scheme, index) => (
                    <div 
                      key={scheme.scheme}
                      className="claim-card animate-fade-in"
                      style={{ animationDelay: `${index * 150}ms` }}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-primary">
                            {scheme.scheme}
                          </h3>
                          <div className="flex items-center gap-2 mt-1">
                            <MapPin className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">
                              {scheme.region}
                            </span>
                          </div>
                        </div>
                        <Badge className="status-indicator-approved">
                          {scheme.confidence}% Match
                        </Badge>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                        <div className="text-center p-3 bg-muted/50 rounded-lg">
                          <Users className="h-5 w-5 text-primary mx-auto mb-1" />
                          <div className="font-semibold">{scheme.eligibleFamilies.toLocaleString()}</div>
                          <div className="text-xs text-muted-foreground">Eligible Families</div>
                        </div>
                        <div className="text-center p-3 bg-muted/50 rounded-lg">
                          <TrendingUp className="h-5 w-5 text-accent mx-auto mb-1" />
                          <div className="font-semibold">{scheme.estimatedBenefit}</div>
                          <div className="text-xs text-muted-foreground">Est. Benefit</div>
                        </div>
                        <div className="text-center p-3 bg-muted/50 rounded-lg">
                          <Brain className="h-5 w-5 text-[hsl(var(--approved-green))] mx-auto mb-1" />
                          <div className="font-semibold">{scheme.confidence}%</div>
                          <div className="text-xs text-muted-foreground">AI Confidence</div>
                        </div>
                        <div className="text-center p-3 bg-muted/50 rounded-lg">
                          <Zap className="h-5 w-5 text-[hsl(var(--clay-orange))] mx-auto mb-1" />
                          <div className="font-semibold">{scheme.implementation}</div>
                          <div className="text-xs text-muted-foreground">Status</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground">Implementation Ready:</span>
                          <Progress value={scheme.confidence} className="w-24 h-2" />
                        </div>
                        <Button variant="default" size="sm">
                          Launch Implementation
                          <ArrowRight className="h-3 w-3 ml-1" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="gap-analysis" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-primary" />
                    Village Development Gaps
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {developmentGaps.map((gap, index) => (
                    <div 
                      key={gap.category}
                      className="space-y-2 animate-fade-in"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{gap.category}</span>
                        <div className="flex items-center gap-2">
                          <Badge className={getPriorityColor(gap.priority)}>
                            {gap.priority}
                          </Badge>
                          <span className="text-sm text-muted-foreground">
                            {gap.villages} villages
                          </span>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>Gap: {gap.gap}%</span>
                          <span>Coverage needed</span>
                        </div>
                        <Progress value={100 - gap.gap} className="h-3" />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="h-5 w-5 text-primary" />
                    Priority Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="h-48 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg flex items-center justify-center">
                      <PieChart className="h-16 w-16 text-muted-foreground animate-spin-slow" />
                    </div>
                    <div className="grid grid-cols-3 gap-3 text-center">
                      <div className="p-3 bg-[hsl(var(--rejected-red))] bg-opacity-10 rounded-lg">
                        <div className="font-semibold text-[hsl(var(--rejected-red))]">67%</div>
                        <div className="text-xs text-muted-foreground">High Priority</div>
                      </div>
                      <div className="p-3 bg-[hsl(var(--pending-yellow))] bg-opacity-10 rounded-lg">
                        <div className="font-semibold text-[hsl(var(--pending-yellow))]">22%</div>
                        <div className="text-xs text-muted-foreground">Medium</div>
                      </div>
                      <div className="p-3 bg-[hsl(var(--approved-green))] bg-opacity-10 rounded-lg">
                        <div className="font-semibold text-[hsl(var(--approved-green))]">11%</div>
                        <div className="text-xs text-muted-foreground">Low</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="predictions" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Income Growth Prediction</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-4xl font-bold text-[hsl(var(--approved-green))] mb-2">
                    +67%
                  </div>
                  <div className="text-sm text-muted-foreground mb-4">
                    Expected income increase in next 2 years
                  </div>
                  <Progress value={67} className="mb-3" />
                  <div className="text-xs text-muted-foreground">
                    Based on FRA implementation and scheme enrollment
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Forest Conservation</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">
                    92%
                  </div>
                  <div className="text-sm text-muted-foreground mb-4">
                    Predicted forest cover retention
                  </div>
                  <Progress value={92} className="mb-3" />
                  <div className="text-xs text-muted-foreground">
                    Community-based conservation effectiveness
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Claim Processing</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-4xl font-bold text-accent mb-2">
                    89 days
                  </div>
                  <div className="text-sm text-muted-foreground mb-4">
                    Predicted average processing time
                  </div>
                  <Progress value={78} className="mb-3" />
                  <div className="text-xs text-muted-foreground">
                    30% improvement with AI assistance
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default InsightsPage;