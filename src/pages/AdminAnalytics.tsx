
import { FRAHeader } from "@/components/FRAHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart3, Users, Settings, Database, Edit, Trash2, Eye, CheckCircle, AlertTriangle } from "lucide-react";
// Sample user data
const users = [
  { id: 1, name: "Asha Devi", email: "asha@example.com", role: "Admin", status: "Active", joined: "2025-08-01" },
  { id: 2, name: "Ramesh Kumar", email: "ramesh@example.com", role: "Moderator", status: "Active", joined: "2025-08-10" },
  { id: 3, name: "Sita Ram", email: "sita@example.com", role: "User", status: "Inactive", joined: "2025-09-01" },
  { id: 4, name: "Sunita Patel", email: "sunita@example.com", role: "User", status: "Active", joined: "2025-09-12" },
];
import { ChartContainer } from "@/components/ui/chart";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  LineChart,
  Line,
  CartesianGrid
} from "recharts";

// Sample data for analytics
const claimsData = [
  { district: "Mandla", approved: 1876, pending: 234, rejected: 235 },
  { district: "Bastar", approved: 1234, pending: 456, rejected: 186 },
  { district: "Rayagada", approved: 1123, pending: 289, rejected: 155 },
  { district: "Adilabad", approved: 678, pending: 198, rejected: 111 },
];

const alertsData = [
  { date: "2025-09-01", alerts: 5 },
  { date: "2025-09-02", alerts: 8 },
  { date: "2025-09-03", alerts: 3 },
  { date: "2025-09-04", alerts: 7 },
  { date: "2025-09-05", alerts: 4 },
  { date: "2025-09-06", alerts: 6 },
  { date: "2025-09-07", alerts: 2 },
];

const userActivityData = [
  { date: "2025-09-01", activeUsers: 12 },
  { date: "2025-09-02", activeUsers: 18 },
  { date: "2025-09-03", activeUsers: 15 },
  { date: "2025-09-04", activeUsers: 20 },
  { date: "2025-09-05", activeUsers: 17 },
  { date: "2025-09-06", activeUsers: 22 },
  { date: "2025-09-07", activeUsers: 19 },
];

const AdminAnalytics = () => {
  return (
    <div className="min-h-screen bg-background">
      <FRAHeader />
      <main className="container px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
          <BarChart3 className="h-8 w-8 text-primary" />
          Admin & Analytics
        </h1>
        <Tabs defaultValue="analytics" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="analytics" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" /> Analytics
            </TabsTrigger>
            <TabsTrigger value="users" className="flex items-center gap-2">
              <Users className="h-4 w-4" /> Users
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center gap-2">
              <Settings className="h-4 w-4" /> Settings
            </TabsTrigger>
          </TabsList>
          <TabsContent value="analytics" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>System Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Claims by Status */}
                  <div>
                    <h3 className="font-semibold mb-2">Claims by Status</h3>
                    <ResponsiveContainer width="100%" height={250}>
                      <BarChart data={claimsData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="district" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="approved" fill="#22c55e" name="Approved" />
                        <Bar dataKey="pending" fill="#eab308" name="Pending" />
                        <Bar dataKey="rejected" fill="#ef4444" name="Rejected" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  {/* Alerts Over Time */}
                  <div>
                    <h3 className="font-semibold mb-2">Alerts Over Time</h3>
                    <ResponsiveContainer width="100%" height={250}>
                      <LineChart data={alertsData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="alerts" stroke="#ef4444" name="Alerts" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  {/* User Activity */}
                  <div>
                    <h3 className="font-semibold mb-2">User Activity</h3>
                    <ResponsiveContainer width="100%" height={250}>
                      <LineChart data={userActivityData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="activeUsers" stroke="#3b82f6" name="Active Users" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="users" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>User Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4 flex justify-end">
                  <button className="bg-primary text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-primary/90 transition">
                    <Users className="h-4 w-4" /> Add User
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm">
                    <thead>
                      <tr className="bg-muted">
                        <th className="px-4 py-2 text-left">Name</th>
                        <th className="px-4 py-2 text-left">Email</th>
                        <th className="px-4 py-2 text-left">Role</th>
                        <th className="px-4 py-2 text-left">Status</th>
                        <th className="px-4 py-2 text-left">Joined</th>
                        <th className="px-4 py-2 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr key={user.id} className="border-b">
                          <td className="px-4 py-2">{user.name}</td>
                          <td className="px-4 py-2">{user.email}</td>
                          <td className="px-4 py-2">{user.role}</td>
                          <td className="px-4 py-2">
                            <span className={user.status === "Active" ? "text-green-600" : "text-red-600"}>{user.status}</span>
                          </td>
                          <td className="px-4 py-2">{user.joined}</td>
                          <td className="px-4 py-2 text-right flex gap-2 justify-end">
                            <button className="p-1 rounded hover:bg-muted" title="View"><Eye className="h-4 w-4" /></button>
                            <button className="p-1 rounded hover:bg-muted" title="Edit"><Edit className="h-4 w-4" /></button>
                            <button className="p-1 rounded hover:bg-muted text-red-600" title="Remove"><Trash2 className="h-4 w-4" /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>System Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Settings toggles */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>Enable Email Notifications</span>
                      <input type="checkbox" className="accent-primary w-5 h-5" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Enable SMS Alerts</span>
                      <input type="checkbox" className="accent-primary w-5 h-5" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Maintenance Mode</span>
                      <input type="checkbox" className="accent-primary w-5 h-5" />
                    </div>
                  </div>
                  {/* Recent activity/logs */}
                  <div>
                    <h3 className="font-semibold mb-2">Recent Activity</h3>
                    <ul className="space-y-2">
                      <li className="flex items-center gap-2 text-green-700">
                        <CheckCircle className="h-4 w-4" /> User <b>Asha Devi</b> approved 12 claims
                      </li>
                      <li className="flex items-center gap-2 text-yellow-700">
                        <AlertTriangle className="h-4 w-4" /> System alert: 2 new violations detected
                      </li>
                      <li className="flex items-center gap-2 text-blue-700">
                        <CheckCircle className="h-4 w-4" /> User <b>Ramesh Kumar</b> added a new resource
                      </li>
                      <li className="flex items-center gap-2 text-red-700">
                        <AlertTriangle className="h-4 w-4" /> User <b>Sita Ram</b> removed from system
                      </li>
                    </ul>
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

export default AdminAnalytics;
