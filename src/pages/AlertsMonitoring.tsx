import { useState } from "react";
import { FRAHeader } from "@/components/FRAHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  AlertTriangle, 
  Bell, 
  Satellite,
  Shield,
  Eye,
  Map,
  Activity,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock,
  MapPin,
  ArrowRight
} from "lucide-react";

const violationAlerts = [
  {
    id: 1,
    type: "encroachment",
    severity: "high",
    title: "Unauthorized Land Clearing Detected",
    location: "Bastar District, Chhattisgarh",
    area: "15.7 hectares",
    detected: "2 hours ago",
    confidence: 94,
    coordinates: "19.3198°N, 82.1277°E",
    status: "active"
  },
  {
    id: 2,
    type: "mining",
    severity: "critical",
    title: "Illegal Mining Activity",
    location: "Sundargarh District, Odisha",
    area: "8.3 hectares",
    detected: "5 hours ago",
    confidence: 87,
    coordinates: "22.1207°N, 84.0322°E",
    status: "investigating"
  },
  {
    id: 3,
    type: "deforestation",
    severity: "medium",
    title: "Forest Cover Reduction",
    location: "Keonjhar District, Odisha",
    area: "3.2 hectares",
    detected: "1 day ago",
    confidence: 76,
    coordinates: "21.6288°N, 85.5822°E",
    status: "verified"
  }
];

const claimJusticeData = [
  { district: "Mandla", state: "MP", total: 2345, approved: 1876, pending: 234, rejected: 235, score: 89 },
  { district: "Bastar", state: "CG", total: 1876, approved: 1234, pending: 456, rejected: 186, score: 72 },
  { district: "Rayagada", state: "OD", total: 1567, approved: 1123, pending: 289, rejected: 155, score: 85 },
  { district: "Adilabad", state: "TG", total: 987, approved: 678, pending: 198, rejected: 111, score: 78 }
];

const AlertsMonitoring = () => {
  const [selectedAlert, setSelectedAlert] = useState<number | null>(null);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical": return "bg-red-600 text-white";
      case "high": return "status-indicator-rejected";
      case "medium": return "status-indicator-pending";
      case "low": return "status-indicator-approved";
      default: return "";
    }
  };

  const getJusticeScoreColor = (score: number) => {
    if (score >= 85) return "text-[hsl(var(--approved-green))]";
    if (score >= 70) return "text-[hsl(var(--pending-yellow))]";
    return "text-[hsl(var(--rejected-red))]";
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
                <AlertTriangle className="h-8 w-8 text-accent" />
                Alerts & Monitoring System
              </h1>
              <p className="text-muted-foreground">
                Real-time monitoring of FRA violations and claim justice tracking
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge className="status-indicator-rejected">
                <Activity className="h-3 w-3 mr-1" />
                3 Active Alerts
              </Badge>
              <Button variant="outline" size="sm">
                <Bell className="h-4 w-4 mr-2" />
                Alert Settings
              </Button>
              <Button className="gradient-government text-white">
                <Shield className="h-4 w-4 mr-2" />
                Emergency Response
              </Button>
            </div>
          </div>
        </div>

        <Tabs defaultValue="violation-alerts" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="violation-alerts" className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              Violation Alerts
            </TabsTrigger>
            <TabsTrigger value="claim-justice" className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              Claim Justice Map
            </TabsTrigger>
            <TabsTrigger value="satellite-monitoring" className="flex items-center gap-2">
              <Satellite className="h-4 w-4" />
              Satellite Monitoring
            </TabsTrigger>
            <TabsTrigger value="response-teams" className="flex items-center gap-2">
              <Eye className="h-4 w-4" />
              Response Teams
            </TabsTrigger>
          </TabsList>

          <TabsContent value="violation-alerts" className="space-y-6">
            {/* Critical Alerts Banner */}
            <Alert className="border-red-200 bg-red-50 dark:bg-red-950">
              <AlertCircle className="h-4 w-4 text-red-600" />
              <AlertTitle className="text-red-800 dark:text-red-200">Critical Alert</AlertTitle>
              <AlertDescription className="text-red-700 dark:text-red-300">
                2 high-priority violations detected in the last 24 hours requiring immediate attention.
              </AlertDescription>
            </Alert>

            <div className="grid lg:grid-cols-3 gap-6">
              {/* Alerts List */}
              <div className="lg:col-span-2 space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Satellite className="h-5 w-5 text-accent" />
                      FRA Violation Alerts
                      <Badge variant="secondary" className="ml-auto">
                        {violationAlerts.length} Active
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {violationAlerts.map((alert, index) => (
                      <div 
                        key={alert.id}
                        className={`claim-card cursor-pointer animate-fade-in ${
                          selectedAlert === alert.id ? 'ring-2 ring-primary' : ''
                        }`}
                        style={{ animationDelay: `${index * 150}ms` }}
                        onClick={() => setSelectedAlert(alert.id)}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <AlertTriangle className={`h-4 w-4 ${
                                alert.severity === 'critical' ? 'text-red-600' : 
                                alert.severity === 'high' ? 'text-orange-600' : 'text-yellow-600'
                              }`} />
                              <h3 className="font-semibold">{alert.title}</h3>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <MapPin className="h-3 w-3" />
                              {alert.location}
                            </div>
                          </div>
                          <Badge className={getSeverityColor(alert.severity)}>
                            {alert.severity}
                          </Badge>
                        </div>

                        <div className="grid grid-cols-3 gap-4 mb-3">
                          <div className="text-center">
                            <div className="text-sm font-medium text-accent">
                              {alert.area}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Affected Area
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-sm font-medium text-primary">
                              {alert.confidence}%
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Confidence
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-sm font-medium">
                              {alert.detected}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Detected
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${
                              alert.status === 'active' ? 'bg-red-500 animate-pulse' :
                              alert.status === 'investigating' ? 'bg-yellow-500' : 'bg-green-500'
                            }`} />
                            <span className="text-xs text-muted-foreground capitalize">
                              {alert.status}
                            </span>
                          </div>
                          <Button variant="outline" size="sm">
                            View Details
                            <ArrowRight className="h-3 w-3 ml-1" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* Alert Details Sidebar */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Map className="h-5 w-5 text-primary" />
                      Alert Location
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {selectedAlert ? (
                      <div className="space-y-3">
                        <div className="h-32 bg-gradient-to-br from-green-100 to-blue-100 rounded-lg flex items-center justify-center">
                          <Map className="h-8 w-8 text-muted-foreground" />
                        </div>
                        <div className="text-sm">
                          <div className="font-medium mb-2">Coordinates:</div>
                          <div className="text-muted-foreground font-mono">
                            {violationAlerts.find(a => a.id === selectedAlert)?.coordinates}
                          </div>
                        </div>
                        <Button variant="outline" size="sm" className="w-full">
                          <Eye className="h-3 w-3 mr-2" />
                          View on Map
                        </Button>
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <Map className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground">
                          Select an alert to view location
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Response Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <Bell className="h-4 w-4 mr-2" />
                      Send SMS Alert
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <Eye className="h-4 w-4 mr-2" />
                      Dispatch Team
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <Shield className="h-4 w-4 mr-2" />
                      Legal Notice
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="claim-justice" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  Claim Justice Heatmap
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    {claimJusticeData.map((district, index) => (
                      <div 
                        key={district.district}
                        className="claim-card animate-fade-in"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <h3 className="font-semibold">{district.district}, {district.state}</h3>
                            <div className="text-sm text-muted-foreground">
                              {district.total} total claims
                            </div>
                          </div>
                          <div className={`text-xl font-bold ${getJusticeScoreColor(district.score)}`}>
                            {district.score}
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-3 text-center">
                          <div className="p-2 bg-[hsl(var(--approved-green))] bg-opacity-10 rounded">
                            <div className="font-semibold text-[hsl(var(--approved-green))]">
                              {district.approved}
                            </div>
                            <div className="text-xs text-muted-foreground">Approved</div>
                          </div>
                          <div className="p-2 bg-[hsl(var(--pending-yellow))] bg-opacity-10 rounded">
                            <div className="font-semibold text-[hsl(var(--pending-yellow))]">
                              {district.pending}
                            </div>
                            <div className="text-xs text-muted-foreground">Pending</div>
                          </div>
                          <div className="p-2 bg-[hsl(var(--rejected-red))] bg-opacity-10 rounded">
                            <div className="font-semibold text-[hsl(var(--rejected-red))]">
                              {district.rejected}
                            </div>
                            <div className="text-xs text-muted-foreground">Rejected</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="h-96 bg-gradient-to-br from-green-100 to-red-100 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-medium mb-2">Justice Heatmap</h3>
                      <p className="text-muted-foreground">
                        Interactive visualization of claim processing efficiency
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="satellite-monitoring" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Satellite className="h-5 w-5 text-primary" />
                  Satellite Monitoring Dashboard
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-96 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <Satellite className="h-16 w-16 text-muted-foreground mx-auto mb-4 animate-spin-slow" />
                    <h3 className="text-xl font-medium mb-2">Live Satellite Feed</h3>
                    <p className="text-muted-foreground">
                      Real-time monitoring from multiple satellite sources
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="response-teams" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="h-5 w-5 text-primary" />
                  Ground Response Teams
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Eye className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-medium mb-2">Response Team Management</h3>
                  <p className="text-muted-foreground mb-4">
                    Coordinate field teams and verification officers
                  </p>
                  <Button variant="outline">
                    Manage Teams
                    <ArrowRight className="h-3 w-3 ml-1" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default AlertsMonitoring;