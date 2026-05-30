// app/dashboard/page.tsx
"use client";
import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProjectForm } from "@/components/ProjectForm";
import { TasksTable } from "@/components/TasksTable";
import { TeamCRUD } from "@/components/TeamCRUD";
import { SettingsForm } from "@/components/SettingsForm";
import { ProjectDetailsDialog } from "@/components/ProjectDetailsDialog";
import { projects, tasks, teamMembers } from "@/lib/store";

export default function DashboardPage() {
  const [refresh, setRefresh] = useState(0);
  const [metrics, setMetrics] = useState({ totalProjects: 0, completedTasks: 0, hoursWorked: 324, activeMembers: 0 });
  
  useEffect(() => {
    const totalProjects = projects.length;
    const completedTasks = tasks.filter(t => t.status === "completed").length;
    const activeMembers = teamMembers.filter(m => m.isActive).length;
    setMetrics({ totalProjects, completedTasks, hoursWorked: 324, activeMembers });
  }, [refresh]);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Dashboard de Proyectos</h1>
          <p className="text-slate-600">Gestiona tus proyectos y tareas con shadcn/ui</p>
          <div className="pt-4"><ProjectForm onProjectCreated={() => setRefresh(r => r+1)} /></div>
        </div>
        
        {/* Métricas actualizadas */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-sm font-medium">Total Proyectos</CardTitle><svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg></CardHeader><CardContent><div className="text-2xl font-bold">{metrics.totalProjects}</div><p className="text-xs text-muted-foreground">Total de proyectos activos</p></CardContent></Card>
          
          <Card><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-sm font-medium">Tareas Completadas</CardTitle><svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg></CardHeader><CardContent><div className="text-2xl font-bold">{metrics.completedTasks}</div><p className="text-xs text-muted-foreground">De {tasks.length} tareas totales</p></CardContent></Card>
          
          <Card><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-sm font-medium">Horas Trabajadas</CardTitle><svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/></svg></CardHeader><CardContent><div className="text-2xl font-bold">{metrics.hoursWorked}h</div><p className="text-xs text-muted-foreground">Este mes</p></CardContent></Card>
          
          <Card><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-sm font-medium">Miembros Activos</CardTitle><svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg></CardHeader><CardContent><div className="text-2xl font-bold">{metrics.activeMembers}</div><p className="text-xs text-muted-foreground">En el equipo</p></CardContent></Card>
        </div>
        
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Resumen</TabsTrigger>
            <TabsTrigger value="projects">Proyectos</TabsTrigger>
            <TabsTrigger value="team">Equipo</TabsTrigger>
            <TabsTrigger value="tasks">Tareas</TabsTrigger>
            <TabsTrigger value="settings">Configuración</TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview" className="space-y-4">
            <Card><CardHeader><CardTitle>Actividad Reciente</CardTitle><CardDescription>Últimas actualizaciones</CardDescription></CardHeader><CardContent><p className="text-muted-foreground">Bienvenido al dashboard. Usa las pestañas para navegar.</p></CardContent></Card>
          </TabsContent>
          
          <TabsContent value="projects" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {projects.map(project => (
                <Card key={project.id}>
                  <CardHeader><div className="flex items-start justify-between"><div><CardTitle className="text-lg">{project.name}</CardTitle><CardDescription>{project.description}</CardDescription></div></div></CardHeader>
                  <CardContent><div className="space-y-3"><div><div className="flex justify-between text-sm"><span>Progreso</span><span>{project.progress}%</span></div><div className="w-full bg-secondary h-2 rounded-full"><div className="h-full bg-primary rounded-full transition-all" style={{ width: `${project.progress}%` }} /></div></div><div className="flex justify-between"><span className="text-sm text-muted-foreground">{project.team} miembros</span><ProjectDetailsDialog projectId={project.id} onDelete={() => setRefresh(r => r+1)} /></div></div></CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="team" className="space-y-4"><TeamCRUD /></TabsContent>
          <TabsContent value="tasks" className="space-y-4"><TasksTable /></TabsContent>
          <TabsContent value="settings" className="space-y-4"><SettingsForm /></TabsContent>
        </Tabs>
      </div>
    </div>
  );
}