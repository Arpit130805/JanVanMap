import { FRAHeader } from "@/components/FRAHeader";
import { FRAMap } from "@/components/FRAMap";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Map, 
  Layers3, 
  Satellite, 
  Globe,
  Navigation,
  Download,
  Share2,
  Settings,
  Maximize2
} from "lucide-react";

const AtlasPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <FRAHeader />
      
      <main className="container px-4 py-8">
        {/* Page Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
                <Map className="h-8 w-8 text-primary" />
                FRA Atlas - Interactive WebGIS
              </h1>
              <p className="text-muted-foreground">
                Comprehensive geospatial visualization of Forest Rights Act implementation
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge className="status-indicator-approved">
                <Globe className="h-3 w-3 mr-1" />
                Live Data
              </Badge>
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Map Settings
              </Button>
              <Button className="gradient-government text-white">
                <Share2 className="h-4 w-4 mr-2" />
                Share Map
              </Button>
            </div>
          </div>
        </div>

        <Tabs defaultValue="interactive-map" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="interactive-map" className="flex items-center gap-2">
              <Map className="h-4 w-4" />
              Interactive Map
            </TabsTrigger>
            <TabsTrigger value="satellite-view" className="flex items-center gap-2">
              <Satellite className="h-4 w-4" />
              Satellite View
            </TabsTrigger>
            <TabsTrigger value="layer-analysis" className="flex items-center gap-2">
              <Layers3 className="h-4 w-4" />
              Layer Analysis
            </TabsTrigger>
            <TabsTrigger value="3d-terrain" className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              3D Terrain
            </TabsTrigger>
          </TabsList>

          <TabsContent value="interactive-map" className="space-y-6">
            {/* Enhanced Map Component */}
            <FRAMap />
            
            {/* Map Tools */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Navigation className="h-5 w-5 text-primary" />
                    Navigation Tools
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <Navigation className="h-4 w-4 mr-2" />
                    Go to Location
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Maximize2 className="h-4 w-4 mr-2" />
                    Full Screen Mode
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Download className="h-4 w-4 mr-2" />
                    Export Map
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Statistics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Visible Claims</span>
                    <span className="font-medium">1,247</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Map Scale</span>
                    <span className="font-medium">1:50,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Coverage Area</span>
                    <span className="font-medium">2,345 km²</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Map Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm">
                    <div className="font-medium mb-1">Data Sources:</div>
                    <ul className="text-muted-foreground space-y-1">
                      <li>• ISRO Bhuvan Satellite Data</li>
                      <li>• Survey of India Topographic Maps</li>
                      <li>• Forest Survey of India</li>
                      <li>• Ministry of Tribal Affairs</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="satellite-view" className="space-y-6">
            <Card className="map-container">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Satellite className="h-5 w-5 text-primary" />
                  High-Resolution Satellite Imagery
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="h-[600px] bg-gradient-to-b from-green-100 to-blue-100 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <Satellite className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Satellite View Loading</h3>
                    <p className="text-muted-foreground">
                      High-resolution imagery from ISRO Bhuvan and Sentinel satellites
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="layer-analysis" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Layers3 className="h-5 w-5 text-primary" />
                    Layer Combinations
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="p-3 border rounded-lg hover:bg-muted/50 cursor-pointer">
                      <div className="font-medium">FRA Claims + Biodiversity</div>
                      <div className="text-sm text-muted-foreground">
                        Analyze overlap between forest rights and protected areas
                      </div>
                    </div>
                    <div className="p-3 border rounded-lg hover:bg-muted/50 cursor-pointer">
                      <div className="font-medium">Water Resources + Settlements</div>
                      <div className="text-sm text-muted-foreground">
                        Identify water access for tribal communities
                      </div>
                    </div>
                    <div className="p-3 border rounded-lg hover:bg-muted/50 cursor-pointer">
                      <div className="font-medium">Government Schemes Overlay</div>
                      <div className="text-sm text-muted-foreground">
                        Show scheme implementation in FRA areas
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Analysis Results</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <Layers3 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">Select Layer Combination</h3>
                    <p className="text-muted-foreground">
                      Choose layers from the left panel to start analysis
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="3d-terrain" className="space-y-6">
            <Card className="map-container">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5 text-primary" />
                  3D Terrain Visualization
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="h-[600px] bg-gradient-to-b from-sky-200 to-green-200 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <Globe className="h-16 w-16 text-muted-foreground mx-auto mb-4 animate-spin-slow" />
                    <h3 className="text-xl font-semibold mb-2">3D Terrain Loading</h3>
                    <p className="text-muted-foreground">
                      Interactive 3D visualization of topography and forest cover
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default AtlasPage;