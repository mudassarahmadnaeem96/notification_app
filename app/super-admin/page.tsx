import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Building2, Users, Bell, Activity, TrendingUp, Plus } from "lucide-react";
import Link from "next/link";

const stats = [
  {
    title: "Total Institutions",
    value: "24",
    change: "+3 this month",
    icon: Building2,
    color: "blue",
  },
  {
    title: "Active Users",
    value: "12,847",
    change: "+1,204 this month",
    icon: Users,
    color: "indigo",
  },
  {
    title: "Notifications Sent",
    value: "45,231",
    change: "+8,432 this month",
    icon: Bell,
    color: "purple",
  },
  {
    title: "Engagement Rate",
    value: "87.3%",
    change: "+2.1% this month",
    icon: Activity,
    color: "emerald",
  },
];

const recentActivity = [
  {
    institution: "Harvard University",
    action: "New user registered",
    time: "2 minutes ago",
    type: "user",
  },
  {
    institution: "MIT",
    action: "Notification broadcast sent",
    time: "15 minutes ago",
    type: "notification",
  },
  {
    institution: "Stanford",
    action: "Branding updated",
    time: "1 hour ago",
    type: "update",
  },
  {
    institution: "Yale",
    action: "New department created",
    time: "2 hours ago",
    type: "department",
  },
];

export default function SuperAdminDashboard() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-500 mt-1">
            Overview of all institutions and platform metrics
          </p>
        </div>
        <Link href="/super-admin/institutions/new">
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            New Institution
          </Button>
        </Link>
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
        {/* Chart Placeholder */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Platform Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center bg-slate-50 rounded-lg">
              <div className="text-center">
                <Activity className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-500">Chart visualization</p>
                <p className="text-sm text-slate-400">
                  Connect to analytics service for data
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-blue-500 mt-2" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900">
                      {activity.action}
                    </p>
                    <p className="text-xs text-slate-500">{activity.institution}</p>
                    <p className="text-xs text-slate-400 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Institutions */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Top Institutions</CardTitle>
          <Link href="/super-admin/institutions">
            <Button variant="outline" size="sm">
              View All
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: "Harvard University", users: 4521, status: "active" },
              { name: "MIT", users: 3842, status: "active" },
              { name: "Stanford", users: 3102, status: "active" },
              { name: "Yale", users: 2891, status: "active" },
            ].map((inst, index) => (
              <div
                key={index}
                className="p-4 rounded-xl border bg-slate-50 hover:bg-white hover:shadow-soft transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">{inst.name}</p>
                    <Badge variant="success" className="text-xs mt-1">
                      Active
                    </Badge>
                  </div>
                </div>
                <p className="text-2xl font-bold text-slate-900">{inst.users.toLocaleString()}</p>
                <p className="text-xs text-slate-500">active users</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}