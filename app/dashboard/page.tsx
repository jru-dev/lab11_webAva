// app/dashboard/page.tsx
"use client";
import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProjectForm } from "@/components/ProjectForm";
import { TasksTable } from "@/components/TasksTable";
import { TeamCRUD } from "@/components/TeamCRUD";
import { SettingsForm } from "@/components/SettingsForm";
import { ProjectDetailsDialog } from "@/components/ProjectDetailsDialog";
import { projects, tasks, teamMembers } from "@/lib/store";

const MetricCard = ({
  label,
  value,
  sub,
  icon,
  accentColor,
  delay,
}: {
  label: string;
  value: string | number;
  sub: string;
  icon: React.ReactNode;
  accentColor: string;
  delay: string;
}) => (
  <div
    className={`metric-card glass-card rounded-2xl p-5 flex flex-col gap-3 hover:translate-y-[-2px] transition-all duration-300 ${delay}`}
  >
    <div className="flex items-start justify-between">
      <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground">{label}</p>
      <div
        className="size-8 rounded-lg flex items-center justify-center"
        style={{ backgroundColor: `${accentColor}18`, color: accentColor }}
      >
        {icon}
      </div>
    </div>
    <div>
      <p className="text-3xl font-bold tracking-tight" style={{ color: accentColor }}>
        {value}
      </p>
      <p className="text-xs text-muted-foreground mt-1">{sub}</p>
    </div>
    <div className="h-[2px] rounded-full" style={{ background: `linear-gradient(90deg, ${accentColor}60, transparent)` }} />
  </div>
);

const StatusBadge = ({ status }: { status: string }) => {
  const colors: Record<string, string> = {
    "En progreso": "oklch(0.72 0.22 165)",
    "En revisión": "oklch(0.65 0.20 220)",
    "Planificado": "oklch(0.68 0.22 290)",
    "Completado": "oklch(0.78 0.18 75)",
  };
  const c = colors[status] || "oklch(0.55 0.02 260)";
  return (
    <span
      className="text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full"
      style={{ backgroundColor: `${c}20`, color: c, border: `1px solid ${c}40` }}
    >
      {status}
    </span>
  );
};

const PriorityDot = ({ priority }: { priority: string }) => {
  const map: Record<string, string> = {
    high: "oklch(0.72 0.22 165)",
    medium: "oklch(0.78 0.18 75)",
    urgent: "oklch(0.65 0.22 25)",
    low: "oklch(0.55 0.05 260)",
  };
  const c = map[priority] || map.low;
  return (
    <span
      className="inline-block size-1.5 rounded-full"
      style={{ backgroundColor: c, boxShadow: `0 0 6px ${c}` }}
    />
  );
};

export default function DashboardPage() {
  const [refresh, setRefresh] = useState(0);
  const [metrics, setMetrics] = useState({ totalProjects: 0, completedTasks: 0, hoursWorked: 324, activeMembers: 0 });

  useEffect(() => {
    setMetrics({
      totalProjects: projects.length,
      completedTasks: tasks.filter((t) => t.status === "completed").length,
      hoursWorked: 324,
      activeMembers: teamMembers.filter((m) => m.isActive).length,
    });
  }, [refresh]);

  return (
    <div className="min-h-screen p-6 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Header */}
        <div className="animate-fade-in flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono tracking-[0.2em] uppercase text-primary mb-1">
              ◈ Sistema de Gestión
            </p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              Dashboard
              <span className="text-primary">.</span>
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Gestiona proyectos, equipo y tareas en un solo lugar
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="size-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-mono text-muted-foreground">Sistema activo</span>
            <ProjectForm onProjectCreated={() => setRefresh((r) => r + 1)} />
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            label="Proyectos"
            value={metrics.totalProjects}
            sub="Total activos"
            delay="animate-fade-in-delay-1"
            accentColor="oklch(0.72 0.22 165)"
            icon={
              <svg className="size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            }
          />
          <MetricCard
            label="Completadas"
            value={metrics.completedTasks}
            sub={`De ${tasks.length} tareas`}
            delay="animate-fade-in-delay-2"
            accentColor="oklch(0.65 0.20 220)"
            icon={
              <svg className="size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          />
          <MetricCard
            label="Horas"
            value={`${metrics.hoursWorked}h`}
            sub="Este mes"
            delay="animate-fade-in-delay-3"
            accentColor="oklch(0.70 0.20 300)"
            icon={
              <svg className="size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          />
          <MetricCard
            label="Equipo"
            value={metrics.activeMembers}
            sub="Miembros activos"
            delay="animate-fade-in-delay-4"
            accentColor="oklch(0.78 0.18 75)"
            icon={
              <svg className="size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            }
          />
        </div>

        {/* Tabs */}
        <div className="animate-fade-in-delay-3">
          <Tabs defaultValue="overview">
            <TabsList className="bg-card/60 border border-border/50 backdrop-blur-sm p-1 h-auto rounded-xl gap-1">
              {["overview", "projects", "team", "tasks", "settings"].map((tab) => {
                const labels: Record<string, string> = {
                  overview: "Resumen",
                  projects: "Proyectos",
                  team: "Equipo",
                  tasks: "Tareas",
                  settings: "Config",
                };
                return (
                  <TabsTrigger
                    key={tab}
                    value={tab}
                    className="text-xs font-medium tracking-wide px-4 py-2 rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-none transition-all"
                  >
                    {labels[tab]}
                  </TabsTrigger>
                );
              })}
            </TabsList>

            {/* Overview */}
            <TabsContent value="overview" className="mt-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Recent activity */}
                <div className="glass-card rounded-2xl p-6">
                  <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-4">
                    Actividad reciente
                  </h3>
                  <div className="space-y-3">
                    {tasks.slice(0, 4).map((task, i) => (
                      <div key={task.id} className="flex items-center gap-3 py-2 border-b border-border/40 last:border-0">
                        <PriorityDot priority={task.priority} />
                        <p className="text-sm flex-1 text-foreground/80">{task.description}</p>
                        <StatusBadge status={task.status === "in-progress" ? "En progreso" : task.status === "completed" ? "Completado" : "Pendiente"} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick stats */}
                <div className="glass-card rounded-2xl p-6">
                  <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-4">
                    Estado de proyectos
                  </h3>
                  <div className="space-y-4">
                    {projects.map((project) => (
                      <div key={project.id}>
                        <div className="flex justify-between text-sm mb-1.5">
                          <span className="text-foreground/80 font-medium truncate max-w-[60%]">{project.name}</span>
                          <span className="text-primary font-mono text-xs font-semibold">{project.progress}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-700"
                            style={{
                              width: `${project.progress}%`,
                              background: `linear-gradient(90deg, oklch(0.72 0.22 165), oklch(0.65 0.20 220))`,
                              boxShadow: project.progress > 50 ? "0 0 8px oklch(0.72 0.22 165 / 0.5)" : "none",
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Projects */}
            <TabsContent value="projects" className="mt-6">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {projects.map((project, i) => (
                  <div
                    key={project.id}
                    className="glass-card rounded-2xl p-5 hover:translate-y-[-2px] transition-all duration-300 group"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                          {project.name}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                          {project.description}
                        </p>
                      </div>
                      <StatusBadge status={project.status} />
                    </div>

                    <div className="mb-4">
                      <div className="flex justify-between text-xs mb-2">
                        <span className="text-muted-foreground">Progreso</span>
                        <span className="text-primary font-mono font-bold">{project.progress}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{
                            width: `${project.progress}%`,
                            background: "linear-gradient(90deg, oklch(0.72 0.22 165), oklch(0.65 0.20 220))",
                          }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <div className="flex -space-x-1.5">
                          {Array.from({ length: Math.min(project.team, 4) }).map((_, j) => (
                            <div
                              key={j}
                              className="size-6 rounded-full border-2 border-card flex items-center justify-center text-[9px] font-bold"
                              style={{
                                backgroundColor: ["oklch(0.72 0.22 165 / 0.2)", "oklch(0.65 0.20 220 / 0.2)", "oklch(0.70 0.20 300 / 0.2)", "oklch(0.78 0.18 75 / 0.2)"][j],
                                color: ["oklch(0.72 0.22 165)", "oklch(0.65 0.20 220)", "oklch(0.70 0.20 300)", "oklch(0.78 0.18 75)"][j],
                              }}
                            >
                              {String.fromCharCode(65 + j)}
                            </div>
                          ))}
                        </div>
                        <span className="text-xs text-muted-foreground">{project.team} miembros</span>
                      </div>
                      <ProjectDetailsDialog projectId={project.id} onDelete={() => setRefresh((r) => r + 1)} />
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="team" className="mt-6">
              <TeamCRUD />
            </TabsContent>

            <TabsContent value="tasks" className="mt-6">
              <TasksTable />
            </TabsContent>

            <TabsContent value="settings" className="mt-6">
              <SettingsForm />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}