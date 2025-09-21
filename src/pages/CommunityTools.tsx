import { FRAHeader } from "@/components/FRAHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, MessageCircle, Share2, FileText, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const communityResources = [
  { id: 1, title: "FRA Success Stories", type: "Document", uploadedBy: "Asha Devi", date: "2025-09-10" },
  { id: 2, title: "Forest Produce Market Rates", type: "Spreadsheet", uploadedBy: "Ramesh Kumar", date: "2025-09-12" },
  { id: 3, title: "Legal Aid Contacts", type: "PDF", uploadedBy: "Sita Ram", date: "2025-09-15" },
];

const communityDiscussions = [
  { id: 1, topic: "How to file a community claim?", author: "Sunita Patel", replies: 5, lastActive: "2 hours ago" },
  { id: 2, topic: "Best practices for NTFP collection", author: "Mahesh Yadav", replies: 3, lastActive: "1 day ago" },
  { id: 3, topic: "Women leadership in FRA implementation", author: "Lalita Bai", replies: 7, lastActive: "3 days ago" },
];

const CommunityTools = () => {
  return (
    <div className="min-h-screen bg-background">
      <FRAHeader />
      <main className="container px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
          <Users className="h-8 w-8 text-primary" />
          Community Tools
        </h1>
        <Tabs defaultValue="resources" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="resources" className="flex items-center gap-2">
              <Share2 className="h-4 w-4" /> Resources
            </TabsTrigger>
            <TabsTrigger value="discussions" className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4" /> Discussions
            </TabsTrigger>
          </TabsList>
          <TabsContent value="resources" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Shared Community Resources</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4 flex justify-end">
                  <Button variant="outline" size="sm">
                    <PlusCircle className="h-4 w-4 mr-2" /> Upload Resource
                  </Button>
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm">
                    <thead>
                      <tr className="bg-muted">
                        <th className="px-4 py-2 text-left">Title</th>
                        <th className="px-4 py-2 text-left">Type</th>
                        <th className="px-4 py-2 text-left">Uploaded By</th>
                        <th className="px-4 py-2 text-left">Date</th>
                        <th className="px-4 py-2"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {communityResources.map((res) => (
                        <tr key={res.id} className="border-b">
                          <td className="px-4 py-2">{res.title}</td>
                          <td className="px-4 py-2">{res.type}</td>
                          <td className="px-4 py-2">{res.uploadedBy}</td>
                          <td className="px-4 py-2">{res.date}</td>
                          <td className="px-4 py-2 text-right">
                            <Button variant="outline" size="sm">
                              <FileText className="h-4 w-4" /> View
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="discussions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Community Discussions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4 flex justify-end">
                  <Button variant="outline" size="sm">
                    <PlusCircle className="h-4 w-4 mr-2" /> Start Discussion
                  </Button>
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm">
                    <thead>
                      <tr className="bg-muted">
                        <th className="px-4 py-2 text-left">Topic</th>
                        <th className="px-4 py-2 text-left">Author</th>
                        <th className="px-4 py-2 text-left">Replies</th>
                        <th className="px-4 py-2 text-left">Last Active</th>
                        <th className="px-4 py-2"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {communityDiscussions.map((d) => (
                        <tr key={d.id} className="border-b">
                          <td className="px-4 py-2">{d.topic}</td>
                          <td className="px-4 py-2">{d.author}</td>
                          <td className="px-4 py-2">{d.replies}</td>
                          <td className="px-4 py-2">{d.lastActive}</td>
                          <td className="px-4 py-2 text-right">
                            <Button variant="outline" size="sm">
                              <MessageCircle className="h-4 w-4" /> View
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default CommunityTools;
