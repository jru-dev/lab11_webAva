// components/TasksTable.tsx
"use client";
import { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { tasks, teamMembers, projects, Task } from "@/lib/store";
import { toast } from "sonner";

type BadgeVariant = "default" | "secondary" | "destructive" | "outline";

const ITEMS_PER_PAGE = 3;

export function TasksTable() {
  const [taskList, setTaskList] = useState(tasks);
  const [open, setOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [formData, setFormData] = useState({
    description: "",
    projectId: "",
    status: "pending" as const,
    priority: "medium" as const,
    userId: "",
    dateline: "",
  });

  const totalPages = Math.ceil(taskList.length / ITEMS_PER_PAGE);
  const paginatedTasks = taskList.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleSave = () => {
    if (!formData.description || !formData.projectId) {
      toast.error("Completa los campos");
      return;
    }
    if (editingTask) {
      const index = taskList.findIndex((t) => t.id === editingTask.id);
      if (index !== -1) taskList[index] = { ...taskList[index], ...formData };
      toast.success("Tarea actualizada");
    } else {
      const newTask = { id: String(taskList.length + 1), ...formData };
      taskList.push(newTask);
      toast.success("Tarea creada");
    }
    setTaskList([...taskList]);
    setOpen(false);
    resetForm();
  };

  const handleDelete = (id: string) => {
    const index = taskList.findIndex((t) => t.id === id);
    if (index !== -1) taskList.splice(index, 1);
    setTaskList([...taskList]);
    toast.success("Tarea eliminada");
  };

  const resetForm = () => {
    setEditingTask(null);
    setFormData({
      description: "",
      projectId: "",
      status: "pending",
      priority: "medium",
      userId: "",
      dateline: "",
    });
  };

  const statusVariant = (s: string): BadgeVariant => {
    const map: Record<string, BadgeVariant> = {
      pending: "outline",
      "in-progress": "secondary",
      completed: "default",
      review: "secondary",
    };
    return map[s] ?? "outline";
  };

  const priorityVariant = (p: string): BadgeVariant => {
    const map: Record<string, BadgeVariant> = {
      low: "outline",
      medium: "secondary",
      high: "default",
      urgent: "destructive",
    };
    return map[p] ?? "outline";
  };

  const getProjectName = (id: string) =>
    projects.find((p) => p.id === id)?.name ?? id;
  const getUserName = (id: string) =>
    teamMembers.find((m) => m.id === id)?.name ?? id;

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Dialog
          open={open}
          onOpenChange={(v) => {
            if (!v) resetForm();
            setOpen(v);
          }}
        >
          <DialogTrigger asChild>
            <Button>+ Nueva Tarea</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingTask ? "Editar" : "Nueva"} Tarea</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div>
                <Label>Descripción *</Label>
                <Input
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                />
              </div>
              <div>
                <Label>Proyecto *</Label>
                <Select
                  onValueChange={(v) =>
                    setFormData({ ...formData, projectId: v })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {projects.map((p) => (
                      <SelectItem key={p.id} value={p.id}>
                        {p.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Estado</Label>
                <Select
                  onValueChange={(v) =>
                    setFormData({
                      ...formData,
                    })
                  }
                  value={formData.status}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pendiente</SelectItem>
                    <SelectItem value="in-progress">En progreso</SelectItem>
                    <SelectItem value="completed">Completado</SelectItem>
                    <SelectItem value="review">Revisión</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Prioridad</Label>
                <Select
                  onValueChange={(v) =>
                    setFormData({
                      ...formData,
                    })
                  }
                  value={formData.priority}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Baja</SelectItem>
                    <SelectItem value="medium">Media</SelectItem>
                    <SelectItem value="high">Alta</SelectItem>
                    <SelectItem value="urgent">Urgente</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Asignado a</Label>
                <Select
                  onValueChange={(v) =>
                    setFormData({ ...formData, userId: v })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {teamMembers.map((m) => (
                      <SelectItem key={m.id} value={m.id}>
                        {m.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Fecha Límite</Label>
                <Input
                  type="date"
                  value={formData.dateline}
                  onChange={(e) =>
                    setFormData({ ...formData, dateline: e.target.value })
                  }
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={handleSave}>Guardar</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>
                <Checkbox />
              </TableHead>
              <TableHead>Tarea</TableHead>
              <TableHead>Proyecto</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>Prioridad</TableHead>
              <TableHead>Asignado</TableHead>
              <TableHead>Fecha</TableHead>
              <TableHead>Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedTasks.map((task) => (
              <TableRow key={task.id}>
                <TableCell>
                  <Checkbox />
                </TableCell>
                <TableCell className="font-medium">{task.description}</TableCell>
                <TableCell>{getProjectName(task.projectId)}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant(task.status)}>
                    {task.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={priorityVariant(task.priority)}>
                    {task.priority}
                  </Badge>
                </TableCell>
                <TableCell>{getUserName(task.userId)}</TableCell>
                <TableCell>{task.dateline}</TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setEditingTask(task);
                        setOpen(true);
                      }}
                    >
                      Editar
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(task.id)}
                    >
                      Eliminar
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            />
          </PaginationItem>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <PaginationItem key={p}>
              <PaginationLink
                isActive={p === currentPage}
                onClick={() => setCurrentPage(p)}
              >
                {p}
              </PaginationLink>
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationNext
              onClick={() =>
                setCurrentPage(Math.min(totalPages, currentPage + 1))
              }
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}