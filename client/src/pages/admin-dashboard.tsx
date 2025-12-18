import { useQuery } from "@tanstack/react-query";
import { Users, MessageSquare, Mail, TrendingUp, Loader2, AlertCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";

interface AdminStats {
  users: { total: number; admins: number };
  contacts: { total: number; new: number };
  chats: { totalSessions: number; totalMessages: number };
}

export default function AdminDashboardPage() {
  const { data, isLoading, error } = useQuery<{ success: boolean; stats: AdminStats }>({
    queryKey: ["/api/admin/stats"],
  });

  const stats = data?.stats;

  const statCards = [
    {
      title: "Total Users",
      value: stats?.users.total || 0,
      description: `${stats?.users.admins || 0} admins`,
      icon: Users,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "Chat Sessions",
      value: stats?.chats.totalSessions || 0,
      description: `${stats?.chats.totalMessages || 0} total messages`,
      icon: MessageSquare,
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      title: "Contact Submissions",
      value: stats?.contacts.total || 0,
      description: `${stats?.contacts.new || 0} new`,
      icon: Mail,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
    {
      title: "Growth",
      value: "+12%",
      description: "vs last month",
      icon: TrendingUp,
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
    },
  ];

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="mb-6">
          <Skeleton className="h-8 w-48 mb-2" />
          <Skeleton className="h-4 w-64" />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <AlertCircle className="w-12 h-12 text-destructive mb-4" />
            <h3 className="font-semibold text-lg mb-2">Failed to load stats</h3>
            <p className="text-muted-foreground text-center">
              There was an error loading the dashboard. Please try again.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <ScrollArea className="h-full">
      <div className="p-6">
        <div className="mb-6">
          <h1 className="font-display text-2xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">
            Overview of your platform's activity
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {statCards.map((stat) => (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                </div>
                <div>
                  <p className="font-display text-3xl font-bold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest platform events</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { text: "New user registered", time: "2 minutes ago" },
                  { text: "Contact form submission", time: "15 minutes ago" },
                  { text: "New chat session started", time: "1 hour ago" },
                  { text: "User updated profile", time: "3 hours ago" },
                ].map((activity, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between py-2 border-b border-border last:border-0"
                  >
                    <span className="text-sm">{activity.text}</span>
                    <span className="text-xs text-muted-foreground">{activity.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common administrative tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-4 rounded-lg border border-border hover-elevate cursor-pointer">
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium text-sm">Manage Users</p>
                      <p className="text-xs text-muted-foreground">View and manage user accounts</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 rounded-lg border border-border hover-elevate cursor-pointer">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium text-sm">Review Contacts</p>
                      <p className="text-xs text-muted-foreground">Respond to contact submissions</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 rounded-lg border border-border hover-elevate cursor-pointer">
                  <div className="flex items-center gap-3">
                    <MessageSquare className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium text-sm">Chat Analytics</p>
                      <p className="text-xs text-muted-foreground">View chat usage statistics</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </ScrollArea>
  );
}
