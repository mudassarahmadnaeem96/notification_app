import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Users,
  Bell,
  Send,
  Activity,
  TrendingUp,
  Building2,
} from "lucide-react";

const stats = [
  {
    title: "Total Users",
    value: "4,521",
    change: "+124 this month",
    icon: Users,
    color: "blue",
  },
  {
    title: "Active Users",
    value: "3,842",
    change: "+89 this month",
    icon: Activity,
    color: "indigo",
  },
  {
    title: "Notifications Sent",
    value: "12,453",
    change: "+2,341 this month",
    icon: Send,
    color: "purple",
  },
  {
    title: "Read Rate",
    value: "87.3%",
    change: "+2.1% this month",
    icon: Bell,
    color: "emerald",
  },
];

const recentNotifications = [
  {
    title: "Exam Schedule Update",
    type: "INFO",
    sentAt: "2 hours ago",
    readCount: 342,
  },
  {
    title: "Holiday Notice",
    type: "URGENT",
    sentAt: "5 hours ago",
    readCount: 412,
  },
  {
    title: "New Department Policy",
    type: "INFO",
    sentAt: "1 day ago",
    readCount: 156,
  },
];

export default function InstitutionDashboardPage() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-500 mt-1">
            Welcome back! Here&apos;s what&apos;s happening at your institution.
          </p>
        </div>
        <Button className="gap-2">
          <Send className="w-4 h-4" />
          Send Notification
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="card-hover">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className={`w-12 h-12 rounded-xl bg-${stat.color}-100 flex items-center justify-center`}>
                  <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
                </div>
                <div className="flex items-center gap-1 text-emerald-600 text-sm">
                  <TrendingUp className="w-4 h-4" />
                  {stat.change.split(" ")[0]}
                </div>
              </div>
              <div className="mt-4">
                <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-sm text-slate-500 mt-1">{stat.title}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts and Activity */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Notification Engagement</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center bg-slate-50 rounded-lg">
              <div className="text-center">
                <Activity className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-500">Notification analytics chart</p>
                <p className="text-sm text-slate-400">
                  Connect to analytics for detailed data
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Notifications */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Notifications</CardTitle>
            <Button variant="ghost" size="sm">
              View All
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentNotifications.map((notif, index) => (
                <div
                  key={index}
                  className="p-3 rounded-lg border hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium text-slate-900 text-sm">
                      {notif.title}
                    </p>
                    <Badge
                      variant={notif.type === "URGENT" ? "destructive" : "secondary"}
                    >
                      {notif.type}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>{notif.sentAt}</span>
                    <span>{notif.readCount} reads</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
              <Users className="w-5 h-5" />
              <span>Add User</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
              <Bell className="w-5 h-5" />
              <span>Broadcast</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
              <Activity className="w-5 h-5" />
              <span>Analytics</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
              <Building2 className="w-5 h-5" />
              <span>Settings</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}