import { FRAHeader } from "@/components/FRAHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BookOpen, 
  Phone, 
  MapPin, 
  Users,
  Scale,
  FileText,
  ExternalLink,
  Search,
  Filter,
  Heart,
  UserCheck,
  Building
} from "lucide-react";

const legalAidOrganizations = [
  {
    id: 1,
    name: "Tribal Rights Foundation",
    type: "NGO",
    location: "Bhopal, Madhya Pradesh",
    contact: "+91-755-2345678",
    email: "help@tribalrights.org",
    specialization: "FRA Implementation",
    casesHandled: 234,
    successRate: 89,
    languages: ["Hindi", "Gondi", "English"]
  },
  {
    id: 2,
    name: "Forest Rights Legal Cell",
    type: "Legal Clinic",
    location: "Bhubaneswar, Odisha", 
    contact: "+91-674-1234567",
    email: "legal@forestrights.org",
    specialization: "Community Rights",
    casesHandled: 167,
    successRate: 92,
    languages: ["Odia", "Hindi", "English"]
  },
  {
    id: 3,
    name: "Adivasi Nyaya Manch",
    type: "Paralegal Network",
    location: "Hyderabad, Telangana",
    contact: "+91-040-9876543",
    email: "support@adivasi-nyaya.org",
    specialization: "Individual Rights",
    casesHandled: 89,
    successRate: 76,
    languages: ["Telugu", "Hindi", "English"]
  }
];

const knowledgeResources = [
  {
    category: "Legal Documents",
    items: [
      { title: "Forest Rights Act 2006 - Complete Text", type: "PDF", downloads: 2345 },
      { title: "FRA Rules and Procedures", type: "PDF", downloads: 1876 },
      { title: "Supreme Court Judgments on FRA", type: "PDF", downloads: 1234 },
      { title: "Community Rights Guidelines", type: "PDF", downloads: 987 }
    ]
  },
  {
    category: "Training Materials",
    items: [
      { title: "Gram Sabha Training Manual", type: "Video", downloads: 3456 },
      { title: "Claim Filing Process Guide", type: "Interactive", downloads: 2789 },
      { title: "Evidence Collection Best Practices", type: "PDF", downloads: 1567 },
      { title: "Community Mapping Techniques", type: "Video", downloads: 1345 }
    ]
  },
  {
    category: "Forms & Templates",
    items: [
      { title: "Individual Forest Rights Claim Form", type: "Form", downloads: 5678 },
      { title: "Community Forest Rights Application", type: "Form", downloads: 3456 },
      { title: "Appeal Application Template", type: "Form", downloads: 1234 },
      { title: "Evidence Documentation Checklist", type: "Checklist", downloads: 2345 }
    ]
  }
];

const ResourcesLegalAid = () => {
  return (
    <div className="min-h-screen bg-background">
      <FRAHeader />
      
      <main className="container px-4 py-8">
        {/* Page Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
                <BookOpen className="h-8 w-8 text-primary" />
                Resources & Legal Aid
              </h1>
              <p className="text-muted-foreground">
                Comprehensive support system for tribal communities and legal assistance
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge className="status-indicator-approved">
                <Heart className="h-3 w-3 mr-1" />
                24/7 Support
              </Badge>
              <Button className="gradient-government text-white">
                <Phone className="h-4 w-4 mr-2" />
                Emergency Helpline
              </Button>
            </div>
          </div>
        </div>

        <Tabs defaultValue="legal-aid" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="legal-aid" className="flex items-center gap-2">
              <Scale className="h-4 w-4" />
              Legal Aid Network
            </TabsTrigger>
            <TabsTrigger value="knowledge-hub" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Knowledge Hub
            </TabsTrigger>
            <TabsTrigger value="helpline" className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              Helpline Services
            </TabsTrigger>
            <TabsTrigger value="training" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Training Programs
            </TabsTrigger>
          </TabsList>

          <TabsContent value="legal-aid" className="space-y-6">
            {/* Search and Filters */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="h-5 w-5 text-primary" />
                  Find Legal Aid Organizations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input placeholder="Search by location or specialization..." className="md:col-span-2" />
                  <Button variant="outline">
                    <Filter className="h-4 w-4 mr-2" />
                    Advanced Search
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Legal Aid Organizations */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {legalAidOrganizations.map((org, index) => (
                <Card 
                  key={org.id}
                  className="claim-card animate-fade-in"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{org.name}</CardTitle>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline">{org.type}</Badge>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <MapPin className="h-3 w-3" />
                            {org.location}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-[hsl(var(--approved-green))]">
                          {org.successRate}% Success
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {org.casesHandled} cases
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="text-sm font-medium mb-1">Specialization:</div>
                      <div className="text-sm text-muted-foreground">{org.specialization}</div>
                    </div>

                    <div>
                      <div className="text-sm font-medium mb-1">Languages:</div>
                      <div className="flex gap-1">
                        {org.languages.map(lang => (
                          <Badge key={lang} variant="secondary" className="text-xs">
                            {lang}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-3 border-t">
                      <Button variant="outline" size="sm" className="flex items-center gap-2">
                        <Phone className="h-3 w-3" />
                        Call Now
                      </Button>
                      <Button variant="outline" size="sm" className="flex items-center gap-2">
                        <ExternalLink className="h-3 w-3" />
                        Contact
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Quick Contact Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="h-5 w-5 text-accent" />
                  Emergency Legal Support
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <Phone className="h-8 w-8 text-accent mx-auto mb-2" />
                    <div className="font-semibold">24/7 Helpline</div>
                    <div className="text-lg font-bold text-primary">1800-FRA-HELP</div>
                  </div>
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <Users className="h-8 w-8 text-primary mx-auto mb-2" />
                    <div className="font-semibold">Legal Counselors</div>
                    <div className="text-lg font-bold text-accent">45+ Active</div>
                  </div>
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <Heart className="h-8 w-8 text-[hsl(var(--approved-green))] mx-auto mb-2" />
                    <div className="font-semibold">Success Rate</div>
                    <div className="text-lg font-bold text-[hsl(var(--approved-green))]">87%</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="knowledge-hub" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {knowledgeResources.map((category, categoryIndex) => (
                <Card 
                  key={category.category}
                  className="animate-fade-in"
                  style={{ animationDelay: `${categoryIndex * 100}ms` }}
                >
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5 text-primary" />
                      {category.category}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {category.items.map((item, itemIndex) => (
                      <div 
                        key={itemIndex}
                        className="flex items-center justify-between p-2 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                      >
                        <div className="flex-1">
                          <div className="text-sm font-medium">{item.title}</div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Badge variant="outline" className="text-xs">
                              {item.type}
                            </Badge>
                            <span>{item.downloads.toLocaleString()} downloads</span>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          <ExternalLink className="h-3 w-3" />
                        </Button>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="helpline" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Phone className="h-5 w-5 text-accent" />
                    Helpline Services
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <div className="font-semibold mb-2">National FRA Helpline</div>
                    <div className="text-2xl font-bold text-primary mb-1">1800-FRA-HELP</div>
                    <div className="text-sm text-muted-foreground">
                      24/7 support in Hindi, English, and 12 tribal languages
                    </div>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <div className="font-semibold mb-2">SMS Support</div>
                    <div className="text-lg font-bold text-accent mb-1">SMS 'FRA' to 9876543210</div>
                    <div className="text-sm text-muted-foreground">
                      Get claim status and guidance via SMS
                    </div>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <div className="font-semibold mb-2">WhatsApp Support</div>
                    <div className="text-lg font-bold text-[hsl(var(--approved-green))] mb-1">+91-9876-543210</div>
                    <div className="text-sm text-muted-foreground">
                      Document upload and guidance support
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Request Legal Aid</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Input placeholder="Your Name" />
                    <Input placeholder="Village/Location" />
                    <Input placeholder="Contact Number" />
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Type of Issue:</label>
                      <select className="w-full p-2 border border-input rounded-md">
                        <option>Claim Rejection</option>
                        <option>Documentation Issues</option>
                        <option>Land Encroachment</option>
                        <option>Other Legal Matter</option>
                      </select>
                    </div>
                    <Button className="w-full gradient-government text-white">
                      <UserCheck className="h-4 w-4 mr-2" />
                      Request Support
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="training" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    Gram Sabha Training
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-4">
                    <div className="text-2xl font-bold text-primary mb-2">156</div>
                    <div className="text-sm text-muted-foreground">
                      Training sessions conducted
                    </div>
                  </div>
                  <Button variant="outline" className="w-full">
                    View Schedule
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building className="h-5 w-5 text-primary" />
                    Officer Training
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-4">
                    <div className="text-2xl font-bold text-accent mb-2">89</div>
                    <div className="text-sm text-muted-foreground">
                      Officers trained this year
                    </div>
                  </div>
                  <Button variant="outline" className="w-full">
                    Training Materials
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-primary" />
                    Online Courses
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-4">
                    <div className="text-2xl font-bold text-[hsl(var(--approved-green))] mb-2">12</div>
                    <div className="text-sm text-muted-foreground">
                      Interactive courses available
                    </div>
                  </div>
                  <Button variant="outline" className="w-full">
                    Start Learning
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default ResourcesLegalAid;