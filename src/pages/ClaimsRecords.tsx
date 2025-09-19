import { useState } from "react";
import { FRAHeader } from "@/components/FRAHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Calendar,
  MapPin,
  Users,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  ArrowUpDown
} from "lucide-react";

const sampleClaims = [
  {
    id: "FRA-MP-2024-001245",
    claimantName: "Ramesh Kumar Tribal",
    village: "Baiga Village",
    district: "Mandla",
    state: "Madhya Pradesh",
    claimType: "Individual Forest Rights",
    landArea: "2.5 hectares",
    status: "approved",
    submissionDate: "2024-01-15",
    approvalDate: "2024-08-22",
    officer: "Dr. Anita Sharma",
    documents: 8
  },
  {
    id: "FRA-OD-2024-000789",
    claimantName: "Sunita Devi",
    village: "Kondh Settlement",
    district: "Rayagada", 
    state: "Odisha",
    claimType: "Community Forest Rights",
    landArea: "45.2 hectares",
    status: "pending",
    submissionDate: "2024-02-28",
    approvalDate: null,
    officer: "Shri Rajesh Panda",
    documents: 12
  },
  {
    id: "FRA-TR-2024-000234",
    claimantName: "Gram Sabha Reang",
    village: "Reang Para",
    district: "North Tripura",
    state: "Tripura", 
    claimType: "Community Rights",
    landArea: "18.7 hectares",
    status: "rejected",
    submissionDate: "2024-01-05",
    approvalDate: null,
    officer: "Ms. Priya Debbarma",
    documents: 6
  },
  {
    id: "FRA-TG-2024-000567",
    claimantName: "Lakshmi Gond",
    village: "Gond Tanda",
    district: "Adilabad",
    state: "Telangana",
    claimType: "Individual Forest Rights", 
    landArea: "3.8 hectares",
    status: "approved",
    submissionDate: "2024-03-10",
    approvalDate: "2024-09-05",
    officer: "Dr. Venkat Rao",
    documents: 10
  },
  {
    id: "FRA-MP-2024-001856",
    claimantName: "Tribal Cooperative Society",
    village: "Bhil Kheda",
    district: "Jhabua",
    state: "Madhya Pradesh",
    claimType: "Community Forest Rights",
    landArea: "67.3 hectares", 
    status: "pending",
    submissionDate: "2024-04-18",
    approvalDate: null,
    officer: "Shri Mohan Bhil",
    documents: 15
  }
];

const ClaimsRecords = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedState, setSelectedState] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [sortField, setSortField] = useState("submissionDate");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved": return "status-indicator-approved";
      case "pending": return "status-indicator-pending"; 
      case "rejected": return "status-indicator-rejected";
      default: return "";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved": return <CheckCircle className="h-4 w-4" />;
      case "pending": return <Clock className="h-4 w-4" />;
      case "rejected": return <XCircle className="h-4 w-4" />;
      default: return null;
    }
  };

  const filteredClaims = sampleClaims.filter(claim => {
    const matchesSearch = claim.claimantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         claim.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         claim.village.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesState = selectedState === "all" || claim.state === selectedState;
    const matchesStatus = selectedStatus === "all" || claim.status === selectedStatus;
    
    return matchesSearch && matchesState && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-background">
      <FRAHeader />
      
      <main className="container px-4 py-8">
        {/* Page Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold mb-2">Claims & Records Management</h1>
          <p className="text-muted-foreground">
            Digitized FRA claims database with advanced search and tracking capabilities
          </p>
        </div>

        <Tabs defaultValue="all-claims" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all-claims">All Claims</TabsTrigger>
            <TabsTrigger value="document-upload">Document Upload</TabsTrigger>
            <TabsTrigger value="verification">Verification Queue</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="all-claims" className="space-y-6">
            {/* Search and Filters */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="h-5 w-5 text-primary" />
                  Search & Filter Claims
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="md:col-span-2">
                    <Input
                      placeholder="Search by name, ID, or village..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full"
                    />
                  </div>
                  <Select value={selectedState} onValueChange={setSelectedState}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select State" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All States</SelectItem>
                      <SelectItem value="Madhya Pradesh">Madhya Pradesh</SelectItem>
                      <SelectItem value="Odisha">Odisha</SelectItem>
                      <SelectItem value="Tripura">Tripura</SelectItem>
                      <SelectItem value="Telangana">Telangana</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                    <SelectTrigger>
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="approved">Approved</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center gap-4 mt-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>Showing {filteredClaims.length} of {sampleClaims.length} claims</span>
                  </div>
                  <div className="flex items-center gap-2 ml-auto">
                    <Button variant="outline" size="sm">
                      <Filter className="h-4 w-4 mr-2" />
                      Advanced Filters
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Export Data
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Claims Table */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    FRA Claims Database
                  </span>
                  <Badge variant="secondary">{filteredClaims.length} Records</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="border-b border-border bg-muted/50">
                      <tr>
                        <th className="text-left p-4 font-medium">
                          <Button variant="ghost" size="sm" className="h-auto p-0 hover:bg-transparent">
                            Claim ID
                            <ArrowUpDown className="h-3 w-3 ml-1" />
                          </Button>
                        </th>
                        <th className="text-left p-4 font-medium">Claimant Details</th>
                        <th className="text-left p-4 font-medium">Location</th>
                        <th className="text-left p-4 font-medium">Claim Type</th>
                        <th className="text-left p-4 font-medium">Area</th>
                        <th className="text-left p-4 font-medium">Status</th>
                        <th className="text-left p-4 font-medium">Dates</th>
                        <th className="text-left p-4 font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredClaims.map((claim, index) => (
                        <tr 
                          key={claim.id} 
                          className="border-b border-border hover:bg-muted/25 transition-colors animate-fade-in"
                          style={{ animationDelay: `${index * 100}ms` }}
                        >
                          <td className="p-4">
                            <div className="font-mono text-sm text-primary font-medium">
                              {claim.id}
                            </div>
                          </td>
                          <td className="p-4">
                            <div>
                              <div className="font-medium">{claim.claimantName}</div>
                              <div className="text-sm text-muted-foreground">
                                Officer: {claim.officer}
                              </div>
                            </div>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3 text-muted-foreground" />
                              <div>
                                <div className="text-sm font-medium">{claim.village}</div>
                                <div className="text-xs text-muted-foreground">
                                  {claim.district}, {claim.state}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="p-4">
                            <Badge variant="outline" className="text-xs">
                              {claim.claimType}
                            </Badge>
                          </td>
                          <td className="p-4">
                            <div className="font-medium">{claim.landArea}</div>
                          </td>
                          <td className="p-4">
                            <Badge className={`${getStatusColor(claim.status)} flex items-center gap-1`}>
                              {getStatusIcon(claim.status)}
                              {claim.status.charAt(0).toUpperCase() + claim.status.slice(1)}
                            </Badge>
                          </td>
                          <td className="p-4">
                            <div className="text-sm">
                              <div className="flex items-center gap-1 mb-1">
                                <Calendar className="h-3 w-3 text-muted-foreground" />
                                <span>Filed: {claim.submissionDate}</span>
                              </div>
                              {claim.approvalDate && (
                                <div className="text-xs text-muted-foreground">
                                  Approved: {claim.approvalDate}
                                </div>
                              )}
                            </div>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              <Button variant="outline" size="sm">
                                <Eye className="h-3 w-3" />
                              </Button>
                              <Button variant="outline" size="sm">
                                <FileText className="h-3 w-3" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="document-upload" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Document Upload & OCR Processing</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">Upload FRA Documents</h3>
                  <p className="text-muted-foreground mb-4">
                    Drag and drop scanned documents or click to browse
                  </p>
                  <Button className="gradient-government text-white">
                    Select Files
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="verification" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Verification Queue
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">504 Claims Pending Verification</h3>
                  <p className="text-muted-foreground mb-4">
                    Documents awaiting officer review and approval
                  </p>
                  <Button variant="outline">View Verification Queue</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Claims by State</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Madhya Pradesh</span>
                      <Badge>12,345</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Odisha</span>
                      <Badge>8,901</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Tripura</span>
                      <Badge>2,456</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Telangana</span>
                      <Badge>874</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Processing Time</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">
                      127 days
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Average processing time
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Success Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-[hsl(var(--approved-green))] mb-2">
                      74.2%
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Overall approval rate
                    </div>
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

export default ClaimsRecords;