import { FRAHeader } from "@/components/FRAHeader";
import { DashboardStats } from "@/components/DashboardStats";
import { FRAMap } from "@/components/FRAMap";
import { LivelihoodMapping } from "@/components/LivelihoodMapping";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  Bell, 
  ArrowRight, 
  AlertTriangle,
  Users,
  FileText,
  Brain,
  Leaf
} from "lucide-react";
import { AnimatePresence, motion } from "@/lib/motion";

const recentAlerts = [
  {
    id: 1,
    type: "violation",
    title: "Encroachment detected in Bastar District",
    description: "Satellite imagery shows potential unauthorized land use",
    time: "2 hours ago",
    severity: "high"
  },
  {
    id: 2,
    type: "claim",
    title: "504 new FRA claims pending review",
    description: "Mandla district requires immediate attention",
    time: "4 hours ago",
    severity: "medium"
  },
  {
    id: 3,
    type: "scheme",
    title: "PM-KISAN scheme matching available",
    description: "1,234 eligible FRA holders identified",
    time: "6 hours ago",
    severity: "low"
  }
];

const quickActions = [
  { name: "Review Claims", icon: FileText, color: "primary", count: "504" },
  { name: "AI Insights", icon: Brain, color: "accent", count: "12" },
  { name: "Community Updates", icon: Users, color: "secondary", count: "28" },
  { name: "Resource Mapping", icon: Leaf, color: "approved", count: "156" }
];

const Index = () => {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "status-indicator-rejected";
      case "medium": return "status-indicator-pending";
      case "low": return "status-indicator-approved";
      default: return "";
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="index-page"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -40 }}
        transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        className="min-h-screen bg-background"
      >
        <FRAHeader />
        {/* Landing Hero Section */}
        <section className="relative w-full h-[320px] md:h-[420px] flex items-center justify-center overflow-hidden mb-8">
          <img
            src="/1689934410_beautiful-pine-trees-mountains.jpg"
            alt="Beautiful pine trees and mountains"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-90"
            draggable="false"
          />
          {/* Simple dark gradient at the bottom for clean fade-out */}
          <div className="pointer-events-none absolute inset-0 z-20" aria-hidden="true">
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          </div>
          <div className="relative z-10 text-center text-white drop-shadow-xl px-4">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Welcome to Jan Van Map</h1>
            <p className="text-lg md:text-2xl max-w-2xl mx-auto mb-4">
              Empowering communities and authorities with AI-powered WebGIS for Forest Rights Act monitoring and decision support.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button size="lg" className="gradient-government text-white font-semibold shadow-lg">Get Started</Button>
              <Button size="lg" variant="outline" className="bg-white/80 text-primary font-semibold shadow-lg">Learn More</Button>
            </div>
          </div>
        </section>
        <main className="container px-4 py-8 space-y-8">
          {/* Welcome Section */}
          <motion.div
            className="text-center space-y-4"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <h1 className="text-4xl font-bold gradient-government bg-clip-text text-transparent">
              Forest Rights Atlas & Decision Support System
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              AI-powered WebGIS platform for integrated monitoring of Forest Rights Act implementation 
              across Madhya Pradesh, Tripura, Odisha, and Telangana
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-[hsl(var(--approved-green))] rounded-full animate-pulse" />
              <span>System Online</span>
              <span>•</span>
              <span>Last Updated: 2 minutes ago</span>
            </div>
          </motion.div>

          {/* Dashboard Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <DashboardStats />
          </motion.div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Map Section - Takes 2 columns */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <FRAMap />
            </motion.div>

            {/* Right Sidebar */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {quickActions.map((action, index) => {
                    const Icon = action.icon;
                    return (
                      <motion.div
                        key={action.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                      >
                        <Button
                          variant="outline"
                          className="w-full justify-between hover:shadow-md transition-all"
                        >
                          <div className="flex items-center gap-2">
                            <Icon className="h-4 w-4" />
                            {action.name}
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="secondary">{action.count}</Badge>
                            <ArrowRight className="h-3 w-3" />
                          </div>
                        </Button>
                      </motion.div>
                    );
                  })}
                </CardContent>
              </Card>

              {/* Recent Alerts */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="h-5 w-5 text-accent" />
                    Recent Alerts
                    <Badge variant="secondary" className="ml-auto">
                      {recentAlerts.length}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recentAlerts.map((alert, index) => (
                    <motion.div
                      key={alert.id}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.7 + index * 0.12 }}
                    >
                      <div 
                        className="border-l-4 border-l-accent pl-4 py-2 hover:bg-muted/50 rounded-r-md transition-colors cursor-pointer"
                      >
                        <div className="flex items-start justify-between mb-1">
                          <h4 className="font-medium text-sm">{alert.title}</h4>
                          <Badge className={`text-xs ${getSeverityColor(alert.severity)}`}>
                            {alert.severity}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mb-2">
                          {alert.description}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <AlertTriangle className="h-3 w-3" />
                          {alert.time}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                  <Button variant="outline" size="sm" className="w-full">
                    View All Alerts
                    <ArrowRight className="h-3 w-3 ml-1" />
                  </Button>
                </CardContent>
              </Card>

              {/* System Status */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">System Status</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Data Freshness</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[hsl(var(--approved-green))] rounded-full" />
                      <span className="text-sm font-medium">2 min ago</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">AI Processing</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[hsl(var(--approved-green))] rounded-full animate-pulse" />
                      <span className="text-sm font-medium">Active</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Satellite Feed</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[hsl(var(--approved-green))] rounded-full" />
                      <span className="text-sm font-medium">Connected</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Database</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[hsl(var(--approved-green))] rounded-full" />
                      <span className="text-sm font-medium">Optimal</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Livelihood Opportunities Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            <LivelihoodMapping />
          </motion.div>
        </main>
      </motion.div>
    </AnimatePresence>
  );
};

export default Index;