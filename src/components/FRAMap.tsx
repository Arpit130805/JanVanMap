import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Map, 
  Layers, 
  Filter, 
  Maximize2, 
  Download,
  TreePine,
  Droplets,
  Home,
  Mountain,
  Eye,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  MapPin
} from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup, ZoomControl } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const mapLayers = [
  { id: "base", name: "Base Map", active: true, color: "bg-gray-400" },
  { id: "ifr", name: "Individual Forest Rights", active: true, color: "bg-[hsl(var(--approved-green))]" },
  { id: "cfr", name: "Community Forest Rights", active: true, color: "bg-[hsl(var(--forest-green))]" },
  { id: "cr", name: "Community Rights", active: false, color: "bg-[hsl(var(--clay-orange))]" },
  { id: "water", name: "Water Bodies", active: false, color: "bg-[hsl(var(--water-blue))]" },
  { id: "settlements", name: "Settlements", active: false, color: "bg-[hsl(var(--land-brown))]" },
  { id: "biodiversity", name: "Biodiversity Zones", active: false, color: "bg-purple-500" },
  { id: "schemes", name: "Govt Schemes", active: false, color: "bg-yellow-500" }
];

const quickFilters = [
  { name: "Madhya Pradesh", count: "12,345", active: true },
  { name: "Odisha", count: "8,901", active: false },
  { name: "Tripura", count: "2,456", active: false },
  { name: "Telangana", count: "874", active: false }
];

export const FRAMap = () => {
  const [activeLayers, setActiveLayers] = useState(
    mapLayers.filter(layer => layer.active).map(layer => layer.id)
  );
  const [activeFilter, setActiveFilter] = useState("Madhya Pradesh");

  const toggleLayer = (layerId: string) => {
    setActiveLayers(prev => 
      prev.includes(layerId) 
        ? prev.filter(id => id !== layerId)
        : [...prev, layerId]
    );
  };

  return (
    <div className="grid lg:grid-cols-4 gap-6">
      {/* Map Container */}
      <div className="lg:col-span-3 space-y-4">
        <Card className="map-container">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Map className="h-5 w-5 text-primary" />
              FRA Atlas - Interactive WebGIS
            </CardTitle>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Maximize2 className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="relative h-[600px] bg-gradient-to-b from-blue-50 to-green-50 rounded-lg overflow-hidden">
              {/* Interactive Leaflet Map */}
              <MapContainer
                center={[23.25, 77.41]}
                zoom={7}
                scrollWheelZoom={true}
                style={{ height: "100%", width: "100%", zIndex: 1 }}
                className="absolute inset-0 w-full h-full"
                zoomControl={false}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {/* Base Map always visible */}
                {activeLayers.includes("base") && (
                  <Marker position={[23.25, 77.41]}>
                    <Popup>Bhopal (Base Map)</Popup>
                  </Marker>
                )}
                {/* Individual Forest Rights */}
                {activeLayers.includes("ifr") && (
                  <Marker position={[22.57, 75.78]}>
                    <Popup>Individual Forest Right: Indore</Popup>
                  </Marker>
                )}
                {/* Community Forest Rights */}
                {activeLayers.includes("cfr") && (
                  <Marker position={[19.3198, 82.1277]}>
                    <Popup>Community Forest Right: Bastar</Popup>
                  </Marker>
                )}
                {/* Community Rights */}
                {activeLayers.includes("cr") && (
                  <Marker position={[21.6288, 85.5822]}>
                    <Popup>Community Right: Keonjhar</Popup>
                  </Marker>
                )}
                {/* Water Bodies */}
                {activeLayers.includes("water") && (
                  <Marker position={[20.27, 85.84]}>
                    <Popup>Water Body: Bhubaneswar</Popup>
                  </Marker>
                )}
                {/* Settlements */}
                {activeLayers.includes("settlements") && (
                  <Marker position={[18.1124, 79.0193]}>
                    <Popup>Settlement: Telangana</Popup>
                  </Marker>
                )}
                {/* Biodiversity Zones */}
                {activeLayers.includes("biodiversity") && (
                  <Marker position={[24.5854, 73.7125]}>
                    <Popup>Biodiversity Zone: Udaipur</Popup>
                  </Marker>
                )}
                {/* Govt Schemes */}
                {activeLayers.includes("schemes") && (
                  <Marker position={[23.8315, 91.2868]}>
                    <Popup>Govt Scheme: Tripura</Popup>
                  </Marker>
                )}
                <ZoomControl position="topright" />
              </MapContainer>
              {/* Map Info Panel */}
              <div className="absolute bottom-4 left-4 bg-card/95 backdrop-blur rounded-lg p-4 shadow-lg border z-[2]">
                <div className="text-sm font-medium mb-2">Current View: Madhya Pradesh</div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span>Zoom: 7</span>
                  <span>Lat: 23.25°N</span>
                  <span>Lon: 77.41°E</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="flex items-center gap-3 flex-wrap">
          {quickFilters.map((filter) => (
            <Button
              key={filter.name}
              variant={activeFilter === filter.name ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveFilter(filter.name)}
              className="flex items-center gap-2"
            >
              <MapPin className="h-3 w-3" />
              {filter.name}
              <Badge variant="secondary" className="ml-1">
                {filter.count}
              </Badge>
            </Button>
          ))}
        </div>
      </div>

      {/* Sidebar Controls */}
      <div className="space-y-6">
        {/* Layers Panel */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Layers className="h-5 w-5 text-primary" />
              Map Layers
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {mapLayers.map((layer) => (
              <div 
                key={layer.id} 
                className="flex items-center justify-between p-2 rounded-md hover:bg-muted/50 cursor-pointer"
                onClick={() => toggleLayer(layer.id)}
              >
                <div className="flex items-center gap-3">
                  <div className={`legend-color ${layer.color}`} />
                  <span className="text-sm font-medium">{layer.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Eye className={`h-4 w-4 ${activeLayers.includes(layer.id) ? 'text-primary' : 'text-muted-foreground'}`} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Filters Panel */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Filter className="h-5 w-5 text-primary" />
              Filters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="status" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="status">Status</TabsTrigger>
                <TabsTrigger value="type">Type</TabsTrigger>
              </TabsList>
              <TabsContent value="status" className="space-y-3 mt-4">
                <div className="legend-item">
                  <div className="legend-color bg-[hsl(var(--approved-green))]" />
                  <span>Approved (74.2%)</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color bg-[hsl(var(--pending-yellow))]" />
                  <span>Pending (19.9%)</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color bg-[hsl(var(--rejected-red))]" />
                  <span>Rejected (5.9%)</span>
                </div>
              </TabsContent>
              <TabsContent value="type" className="space-y-3 mt-4">
                <div className="legend-item">
                  <TreePine className="h-4 w-4 text-[hsl(var(--forest-green))]" />
                  <span>Forest Rights</span>
                </div>
                <div className="legend-item">
                  <Home className="h-4 w-4 text-[hsl(var(--land-brown))]" />
                  <span>Settlement Rights</span>
                </div>
                <div className="legend-item">
                  <Droplets className="h-4 w-4 text-[hsl(var(--water-blue))]" />
                  <span>Water Rights</span>
                </div>
                <div className="legend-item">
                  <Mountain className="h-4 w-4 text-purple-500" />
                  <span>Grazing Rights</span>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Region Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Total Claims</span>
              <span className="font-semibold">12,345</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Forest Area</span>
              <span className="font-semibold">1.2M ha</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Villages</span>
              <span className="font-semibold">4,567</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Beneficiaries</span>
              <span className="font-semibold">89,234</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};