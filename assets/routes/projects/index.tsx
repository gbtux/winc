import { useState } from "react"
import { createFileRoute, Link } from '@tanstack/react-router'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CalendarDays, Search, Plus, MoreHorizontal, Edit, Trash2 } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export const Route = createFileRoute('/projects/')({
  component: ProjectsList,
})

// Mock projects data
const allProjects = [
    {
        id: 1,
        name: "Website Redesign",
        description: "Complete overhaul of company website with modern design",
        status: "In Progress",
        progress: 75,
        priority: "High",
        dueDate: "2024-02-15",
        assignee: "John Doe",
        createdAt: "2024-01-10",
    },
    {
        id: 2,
        name: "Mobile App Development",
        description: "Native iOS and Android app for customer engagement",
        status: "Planning",
        progress: 25,
        priority: "Medium",
        dueDate: "2024-03-01",
        assignee: "Jane Smith",
        createdAt: "2024-01-15",
    },
    {
        id: 3,
        name: "Database Migration",
        description: "Migrate legacy database to cloud infrastructure",
        status: "Completed",
        progress: 100,
        priority: "High",
        dueDate: "2024-01-30",
        assignee: "Mike Johnson",
        createdAt: "2024-01-05",
    },
    {
        id: 4,
        name: "Marketing Campaign",
        description: "Q1 digital marketing campaign across all channels",
        status: "In Progress",
        progress: 60,
        priority: "Low",
        dueDate: "2024-02-20",
        assignee: "Sarah Wilson",
        createdAt: "2024-01-20",
    },
    {
        id: 5,
        name: "API Integration",
        description: "Integrate third-party APIs for enhanced functionality",
        status: "Review",
        progress: 90,
        priority: "Medium",
        dueDate: "2024-02-10",
        assignee: "John Doe",
        createdAt: "2024-01-12",
    },
    {
        id: 6,
        name: "Security Audit",
        description: "Comprehensive security review and vulnerability assessment",
        status: "Planning",
        progress: 10,
        priority: "High",
        dueDate: "2024-03-15",
        assignee: "Mike Johnson",
        createdAt: "2024-01-25",
    },
]

export default function ProjectsList() {
    const [searchTerm, setSearchTerm] = useState("")
    const [statusFilter, setStatusFilter] = useState("all")
    const [priorityFilter, setPriorityFilter] = useState("all")

    const filteredProjects = allProjects.filter((project) => {
        const matchesSearch =
            project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            project.description.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesStatus = statusFilter === "all" || project.status === statusFilter
        const matchesPriority = priorityFilter === "all" || project.priority === priorityFilter

        return matchesSearch && matchesStatus && matchesPriority
    })

    const getStatusColor = (status: string) => {
        switch (status) {
            case "Completed":
                return "default"
            case "In Progress":
                return "secondary"
            case "Planning":
                return "outline"
            case "Review":
                return "destructive"
            default:
                return "outline"
        }
    }

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case "High":
                return "destructive"
            case "Medium":
                return "default"
            case "Low":
                return "secondary"
            default:
                return "outline"
        }
    }

    return (
        <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
            <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">All Projects</h2>
                <Button asChild>
                    <Link to='/projects/new'>
                        <Plus className="mr-2 h-4 w-4" />
                        New Project
                    </Link>
                </Button>
            </div>

            {/* Filters */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Filters</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col space-y-4 md:flex-row md:space-y-0 md:space-x-4">
                        <div className="flex-1">
                            <div className="relative">
                                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input
                                    placeholder="Search projects..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-8"
                                />
                            </div>
                        </div>
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                            <SelectTrigger className="w-full md:w-[180px]">
                                <SelectValue placeholder="Filter by status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Status</SelectItem>
                                <SelectItem value="Planning">Planning</SelectItem>
                                <SelectItem value="In Progress">In Progress</SelectItem>
                                <SelectItem value="Review">Review</SelectItem>
                                <SelectItem value="Completed">Completed</SelectItem>
                            </SelectContent>
                        </Select>
                        <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                            <SelectTrigger className="w-full md:w-[180px]">
                                <SelectValue placeholder="Filter by priority" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Priority</SelectItem>
                                <SelectItem value="High">High</SelectItem>
                                <SelectItem value="Medium">Medium</SelectItem>
                                <SelectItem value="Low">Low</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </CardContent>
            </Card>

            {/* Projects Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project) => (
                    <Card key={project.id} className="hover:shadow-md transition-shadow">
                        <CardHeader className="pb-3">
                            <div className="flex items-start justify-between">
                                <div className="space-y-1">
                                    <CardTitle className="text-lg">
                                        <Link
                                            to="/projects/$projectId"
                                            params={{
                                                projectId: project.id,
                                            }}>{project.name}</Link>
                                    </CardTitle>
                                    <CardDescription className="text-sm">{project.description}</CardDescription>
                                </div>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="sm">
                                            <MoreHorizontal className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem>
                                            <Edit className="mr-2 h-4 w-4" />
                                            Edit
                                        </DropdownMenuItem>
                                        <DropdownMenuItem className="text-destructive">
                                            <Trash2 className="mr-2 h-4 w-4" />
                                            Delete
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between">
                                <Badge variant={getStatusColor(project.status)}>{project.status}</Badge>
                                <Badge variant={getPriorityColor(project.priority)}>{project.priority}</Badge>
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                    <span>Progress</span>
                                    <span>{project.progress}%</span>
                                </div>
                                <Progress value={project.progress} />
                            </div>

                            <div className="space-y-2 text-sm text-muted-foreground">
                                <div className="flex items-center">
                                    <CalendarDays className="mr-2 h-3 w-3" />
                                    <span>Due: {project.dueDate}</span>
                                </div>
                                <div>
                                    <span>Assigned to: {project.assignee}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {filteredProjects.length === 0 && (
                <Card>
                    <CardContent className="flex flex-col items-center justify-center py-12">
                        <div className="text-center space-y-2">
                            <h3 className="text-lg font-semibold">No projects found</h3>
                            <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    )

}
