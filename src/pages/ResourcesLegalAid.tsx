import { FRAHeader } from "@/components/FRAHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Phone, MapPin, Users, FileText, ExternalLink, Heart, UserCheck } from "lucide-react";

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
              <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <BookOpen className="h-8 w-8 text-primary" />
                Resources & Legal Aid
              </h1>
              <p className="text-muted-foreground">
                Legal aid, knowledge resources, and government forms for FRA implementation
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge className="status-indicator-approved">
                <Heart className="h-3 w-3 mr-1" />
                Support
              </Badge>
              <Button className="gradient-government text-white">
                <Phone className="h-4 w-4 mr-2" />
                Helpline
              </Button>
            </div>
          </div>
        </div>
        <Tabs defaultValue="legal-aid" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="legal-aid" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" /> Legal Aid
            </TabsTrigger>
            <TabsTrigger value="resources" className="flex items-center gap-2">
              <FileText className="h-4 w-4" /> Knowledge Resources
            </TabsTrigger>
            <TabsTrigger value="forms" className="flex items-center gap-2">
              <FileText className="h-4 w-4" /> Forms & Templates
            </TabsTrigger>
            <TabsTrigger value="contacts" className="flex items-center gap-2">
              <Users className="h-4 w-4" /> Contacts
            </TabsTrigger>
          </TabsList>

          {/* --- LEGAL AID TAB --- */}
          <TabsContent value="legal-aid" className="space-y-6">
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
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* --- KNOWLEDGE RESOURCES TAB --- */}
          <TabsContent value="resources" className="space-y-6">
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

          {/* --- FORMS & TEMPLATES TAB --- */}
          <TabsContent value="forms" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    Downloadable Forms
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {knowledgeResources[2].items.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          {item.type}
                        </Badge>
                        <span>{item.title}</span>
                        <Button variant="ghost" size="sm">
                          <ExternalLink className="h-3 w-3" />
                        </Button>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* --- CONTACTS TAB --- */}
          <TabsContent value="contacts" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    Legal Aid Contacts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {legalAidOrganizations.map((org, idx) => (
                      <li key={idx} className="flex flex-col gap-1">
                        <span className="font-semibold">{org.name}</span>
                        <span className="text-xs text-muted-foreground">{org.type} - {org.location}</span>
                        <span className="text-xs">Contact: {org.contact}</span>
                        <span className="text-xs">Email: {org.email}</span>
                      </li>
                    ))}
                  </ul>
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

