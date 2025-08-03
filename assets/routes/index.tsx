import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { CalendarDays, Clock, Users, TrendingUp, CheckCircle2, Plus } from "lucide-react"
import { createFileRoute} from "@tanstack/react-router";

export const Route = createFileRoute("/")({
    component: Dashboard,
});

// Mock data for dashboard
const dashboardData = {
  totalProjects: 12,
  activeProjects: 8,
  completedProjects: 4,
  teamMembers: 15,
  recentProjects: [
    {
      id: 1,
      name: "Website Redesign",
      status: "In Progress",
      progress: 75,
      dueDate: "2024-02-15",
      priority: "High",
    },
    {
      id: 2,
      name: "Mobile App Development",
      status: "Planning",
      progress: 25,
      dueDate: "2024-03-01",
      priority: "Medium",
    },
    {
      id: 3,
      name: "Database Migration",
      status: "Completed",
      progress: 100,
      dueDate: "2024-01-30",
      priority: "High",
    },
    {
      id: 4,
      name: "Marketing Campaign",
      status: "In Progress",
      progress: 60,
      dueDate: "2024-02-20",
      priority: "Low",
    },
  ],
}

export default function Dashboard() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardData.totalProjects}</div>
            <p className="text-xs text-muted-foreground">+2 from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardData.activeProjects}</div>
            <p className="text-xs text-muted-foreground">Currently in progress</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardData.completedProjects}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Team Members</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardData.teamMembers}</div>
            <p className="text-xs text-muted-foreground">Active contributors</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Projects */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Recent Projects</CardTitle>
            <CardDescription>Your latest project updates and progress</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {dashboardData.recentProjects.map((project) => (
              <div key={project.id} className="flex items-center space-x-4">
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium leading-none">{project.name}</p>
                    <Badge
                      variant={
                        project.priority === "High"
                          ? "destructive"
                          : project.priority === "Medium"
                            ? "default"
                            : "secondary"
                      }
                    >
                      {project.priority}
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Progress value={project.progress} className="flex-1" />
                    <span className="text-xs text-muted-foreground">{project.progress}%</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <CalendarDays className="h-3 w-3" />
                    <span>Due: {project.dueDate}</span>
                    <Badge variant="outline" className="text-xs">
                      {project.status}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <a href="/new-project" className="flex items-center space-x-2 rounded-lg border p-3 hover:bg-accent">
                <Plus className="h-4 w-4" />
                <span className="text-sm">Create New Project</span>
              </a>
              <a href="/projects" className="flex items-center space-x-2 rounded-lg border p-3 hover:bg-accent">
                <TrendingUp className="h-4 w-4" />
                <span className="text-sm">View All Projects</span>
              </a>
              <a href="/team" className="flex items-center space-x-2 rounded-lg border p-3 hover:bg-accent">
                <Users className="h-4 w-4" />
                <span className="text-sm">Manage Team</span>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
