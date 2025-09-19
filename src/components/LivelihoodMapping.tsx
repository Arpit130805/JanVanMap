import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  Leaf, 
  Droplets, 
  TreePine, 
  Mountain,
  Wheat,
  Flower,
  Target,
  TrendingUp,
  MapPin,
  Calendar,
  Users,
  DollarSign
} from "lucide-react";

const livelihoodOpportunities = [
  {
    id: 1,
    title: "Sustainable Bamboo Harvesting",
    description: "Eco-friendly bamboo cultivation and processing for handicrafts",
    season: "Year-round",
    potential: "₹25,000-45,000 per year",
    difficulty: "Medium",
    participants: 234,
    successRate: 87,
    icon: TreePine,
    color: "text-[hsl(var(--forest-green))]",
    bgColor: "bg-[hsl(var(--forest-green))] bg-opacity-10"
  },
  {
    id: 2,
    title: "Forest Honey Production",
    description: "Traditional beekeeping and honey collection from forest areas",
    season: "Nov - April",
    potential: "₹15,000-30,000 per season",
    difficulty: "Easy",
    participants: 156,
    successRate: 92,
    icon: Flower,
    color: "text-[hsl(var(--clay-orange))]",
    bgColor: "bg-[hsl(var(--clay-orange))] bg-opacity-10"
  },
  {
    id: 3,
    title: "Medicinal Plant Cultivation",
    description: "Growing and selling traditional medicinal plants",
    season: "Monsoon",
    potential: "₹20,000-35,000 per year",
    difficulty: "Hard",
    participants: 89,
    successRate: 78,
    icon: Leaf,
    color: "text-[hsl(var(--approved-green))]",
    bgColor: "bg-[hsl(var(--approved-green))] bg-opacity-10"
  },
  {
    id: 4,
    title: "Eco-Tourism Guide Services",
    description: "Community-based tourism and nature guide services",
    season: "Oct - March",
    potential: "₹30,000-60,000 per season",
    difficulty: "Medium",
    participants: 67,
    successRate: 85,
    icon: Mountain,
    color: "text-[hsl(var(--water-blue))]",
    bgColor: "bg-[hsl(var(--water-blue))] bg-opacity-10"
  }
];

const forestResources = [
  { name: "Bamboo Groves", coverage: "2,345 hectares", potential: "High", icon: TreePine },
  { name: "Honey Collection Areas", coverage: "1,876 hectares", potential: "Medium", icon: Flower },
  { name: "Medicinal Plants", coverage: "987 hectares", potential: "High", icon: Leaf },
  { name: "Fruit Trees", coverage: "1,234 hectares", potential: "Medium", icon: Wheat },
  { name: "Water Bodies", coverage: "456 hectares", potential: "Low", icon: Droplets }
];

const marketingSupport = [
  {
    channel: "Forest Produce Cooperatives",
    reach: "12 Districts",
    commission: "5-8%",
    support: "High"
  },
  {
    channel: "Government MSP Schemes",
    reach: "State-wide",
    commission: "0%",
    support: "High"
  },
  {
    channel: "Online Marketplaces",
    reach: "National",
    commission: "12-15%",
    support: "Medium"
  }
];

export const LivelihoodMapping = () => {
  const [selectedOpportunity, setSelectedOpportunity] = useState<number | null>(null);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case "easy": return "status-indicator-approved";
      case "medium": return "status-indicator-pending";
      case "hard": return "status-indicator-rejected";
      default: return "";
    }
  };

  const getPotentialColor = (potential: string) => {
    switch (potential.toLowerCase()) {
      case "high": return "text-[hsl(var(--approved-green))]";
      case "medium": return "text-[hsl(var(--pending-yellow))]";
      case "low": return "text-[hsl(var(--rejected-red))]";
      default: return "";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Leaf className="h-6 w-6 text-primary" />
            Sustainable Livelihood Opportunities
          </h2>
          <p className="text-muted-foreground mt-1">
            Forest-based income generation and resource mapping
          </p>
        </div>
        <Button className="gradient-earth text-white">
          <Target className="h-4 w-4 mr-2" />
          Join Program
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Livelihood Opportunities */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-accent" />
                Income Generation Opportunities
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {livelihoodOpportunities.map((opportunity, index) => {
                const Icon = opportunity.icon;
                return (
                  <div 
                    key={opportunity.id}
                    className={`claim-card cursor-pointer animate-fade-in ${
                      selectedOpportunity === opportunity.id ? 'ring-2 ring-primary' : ''
                    }`}
                    style={{ animationDelay: `${index * 150}ms` }}
                    onClick={() => setSelectedOpportunity(opportunity.id)}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-lg ${opportunity.bgColor}`}>
                        <Icon className={`h-6 w-6 ${opportunity.color}`} />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-lg">{opportunity.title}</h3>
                            <p className="text-sm text-muted-foreground">
                              {opportunity.description}
                            </p>
                          </div>
                          <Badge className={getDifficultyColor(opportunity.difficulty)}>
                            {opportunity.difficulty}
                          </Badge>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                          <div className="text-center">
                            <Calendar className="h-4 w-4 text-muted-foreground mx-auto mb-1" />
                            <div className="text-xs font-medium">{opportunity.season}</div>
                            <div className="text-xs text-muted-foreground">Season</div>
                          </div>
                          <div className="text-center">
                            <DollarSign className="h-4 w-4 text-accent mx-auto mb-1" />
                            <div className="text-xs font-medium">{opportunity.potential}</div>
                            <div className="text-xs text-muted-foreground">Income</div>
                          </div>
                          <div className="text-center">
                            <Users className="h-4 w-4 text-primary mx-auto mb-1" />
                            <div className="text-xs font-medium">{opportunity.participants}</div>
                            <div className="text-xs text-muted-foreground">Participants</div>
                          </div>
                          <div className="text-center">
                            <TrendingUp className="h-4 w-4 text-[hsl(var(--approved-green))] mx-auto mb-1" />
                            <div className="text-xs font-medium">{opportunity.successRate}%</div>
                            <div className="text-xs text-muted-foreground">Success</div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-muted-foreground">Success Rate:</span>
                            <Progress value={opportunity.successRate} className="w-20 h-2" />
                          </div>
                          <Button variant="outline" size="sm">
                            Learn More
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Forest Resources */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TreePine className="h-5 w-5 text-primary" />
                Forest Resources
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {forestResources.map((resource, index) => {
                const Icon = resource.icon;
                return (
                  <div 
                    key={resource.name}
                    className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-primary" />
                      <div>
                        <div className="text-sm font-medium">{resource.name}</div>
                        <div className="text-xs text-muted-foreground">{resource.coverage}</div>
                      </div>
                    </div>
                    <Badge className={`text-xs ${
                      resource.potential === 'High' ? 'status-indicator-approved' :
                      resource.potential === 'Medium' ? 'status-indicator-pending' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      {resource.potential}
                    </Badge>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Marketing Support */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-accent" />
                Marketing Channels
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {marketingSupport.map((channel, index) => (
                <div 
                  key={channel.channel}
                  className="p-3 border rounded-lg animate-fade-in"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="font-medium text-sm mb-2">{channel.channel}</div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-muted-foreground">Reach: </span>
                      <span className="font-medium">{channel.reach}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Commission: </span>
                      <span className="font-medium">{channel.commission}</span>
                    </div>
                  </div>
                  <div className="mt-2">
                    <Badge className={`text-xs ${
                      channel.support === 'High' ? 'status-indicator-approved' :
                      channel.support === 'Medium' ? 'status-indicator-pending' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      {channel.support} Support
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Program Impact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-1">546</div>
                <div className="text-sm text-muted-foreground">Families Benefited</div>
              </div>
              
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="p-2 bg-muted/50 rounded-lg">
                  <div className="text-lg font-semibold text-accent">₹2.4Cr</div>
                  <div className="text-xs text-muted-foreground">Total Income</div>
                </div>
                <div className="p-2 bg-muted/50 rounded-lg">
                  <div className="text-lg font-semibold text-[hsl(var(--approved-green))]">87%</div>
                  <div className="text-xs text-muted-foreground">Success Rate</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};