import {createFileRoute, Link} from '@tanstack/react-router'
import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Calendar, Users, Clock } from "lucide-react"
import { GanttChart } from "@/components/project/gantt-chart"
//import { KanbanBoard } from "@/components/project/kanban-board"
//import { OperationList } from "@/components/project/operation-list"
//import { FileManager } from "@/components/project/file-manager"

export const Route = createFileRoute('/projects/$projectId')({
    component: ProjectDetails
})

// Mock project data
const projectData = {
    id: 1,
    name: "Website Redesign",
    description: "Complete overhaul of company website with modern design and improved user experience",
    status: "In Progress",
    priority: "High",
    startDate: "2024-01-15",
    endDate: "2024-03-15",
    progress: 65,
    teamMembers: ["John Doe", "Jane Smith", "Mike Johnson"],
    budget: "$50,000",
}

export default function ProjectDetails() {
    const { projectId } = Route.useParams()
    const [activeTab, setActiveTab] = useState("planning")
    return (
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
          {/* Header */}
          <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" asChild>
                  <Link to="/projects">
                      <ArrowLeft className="h-4 w-4" />
                      Back to Projects
                  </Link>
              </Button>
          </div>

          {/* Project Info */}
          <div className="space-y-4">
              <div className="flex items-start justify-between">
                  <div className="space-y-2">
                      <h1 className="text-3xl font-bold tracking-tight">{projectData.name}</h1>
                      <p className="text-muted-foreground">{projectData.description}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                      <Badge variant="secondary">{projectData.status}</Badge>
                      <Badge variant="destructive">{projectData.priority}</Badge>
                  </div>
              </div>

              {/* Project Stats */}
              <div className="grid gap-4 md:grid-cols-4">
                  <Card>
                      <CardContent className="flex items-center p-4">
                          <Calendar className="h-4 w-4 text-muted-foreground mr-2" />
                          <div className="space-y-1">
                              <p className="text-sm font-medium">Duration</p>
                              <p className="text-xs text-muted-foreground">
                                  {projectData.startDate} - {projectData.endDate}
                              </p>
                          </div>
                      </CardContent>
                  </Card>
                  <Card>
                      <CardContent className="flex items-center p-4">
                          <Users className="h-4 w-4 text-muted-foreground mr-2" />
                          <div className="space-y-1">
                              <p className="text-sm font-medium">Team Size</p>
                              <p className="text-xs text-muted-foreground">{projectData.teamMembers.length} members</p>
                          </div>
                      </CardContent>
                  </Card>
                  <Card>
                      <CardContent className="flex items-center p-4">
                          <Clock className="h-4 w-4 text-muted-foreground mr-2" />
                          <div className="space-y-1">
                              <p className="text-sm font-medium">Progress</p>
                              <p className="text-xs text-muted-foreground">{projectData.progress}% complete</p>
                          </div>
                      </CardContent>
                  </Card>
                  <Card>
                      <CardContent className="flex items-center p-4">
                          <div className="space-y-1">
                              <p className="text-sm font-medium">Budget</p>
                              <p className="text-xs text-muted-foreground">{projectData.budget}</p>
                          </div>
                      </CardContent>
                  </Card>
              </div>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
              <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="planning">Planning</TabsTrigger>
                  <TabsTrigger value="kanban">Kanban</TabsTrigger>
                  <TabsTrigger value="operations">Operations</TabsTrigger>
                  <TabsTrigger value="files">Files</TabsTrigger>
              </TabsList>

              <TabsContent value="planning" className="space-y-4">
                  <Card>
                      <CardHeader>
                          <CardTitle>Project Timeline</CardTitle>
                          <CardDescription>Gantt chart view of project tasks and milestones</CardDescription>
                      </CardHeader>
                      <CardContent>
                          <GanttChart projectId={projectId} />
                      </CardContent>
                  </Card>
              </TabsContent>

              {/*
              <TabsContent value="kanban" className="space-y-4">
                  <KanbanBoard projectId={projectId} />
              </TabsContent>

              <TabsContent value="operations" className="space-y-4">
                  <Card>
                      <CardHeader>
                          <CardTitle>Operations</CardTitle>
                          <CardDescription>Manage project operations and their associated tasks</CardDescription>
                      </CardHeader>
                      <CardContent>
                          <OperationList projectId={params.id} />
                      </CardContent>
                  </Card>
              </TabsContent>

              <TabsContent value="files" className="space-y-4">
                  <Card>
                      <CardHeader>
                          <CardTitle>File Manager</CardTitle>
                          <CardDescription>Upload, organize, and manage project files</CardDescription>
                      </CardHeader>
                      <CardContent>
                          <FileManager projectId={params.id} />
                      </CardContent>
                  </Card>
              </TabsContent>*/}
          </Tabs>
      </div>
  )
}
