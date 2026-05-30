// components/ProjectDetailsDialog.tsx
"use client";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { projects, teamMembers } from "@/lib/store";
import { toast } from "sonner";

export function ProjectDetailsDialog({ projectId, onDelete }: { projectId: string; onDelete?: () => void }) {
  const project = projects.find(p => p.id === projectId);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  
  if (!project) return null;
  
  const projectMembers = teamMembers.filter(m => project.teamMembers.includes(m.id));
  
  const handleDelete = () => {
    const index = projects.findIndex(p => p.id === projectId);
    if (index !== -1) projects.splice(index, 1);
    toast.success("Proyecto eliminado");
    setShowDeleteDialog(false);
    onDelete?.();
  };
  
  return (
    <>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="ghost" size="sm">Ver detalles</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{project.name}</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <p><strong>Descripción:</strong> {project.description}</p>
            <p><strong>Categoría:</strong> <Badge>{project.category}</Badge></p>
            <p><strong>Prioridad:</strong> <Badge variant="outline">{project.priority}</Badge></p>
            <p><strong>Estado:</strong> <Badge>{project.status}</Badge></p>
            <p><strong>Progreso:</strong> {project.progress}%</p>
            <p><strong>Miembros del equipo:</strong></p>
            <ul className="list-disc pl-5">
              {projectMembers.map(m => <li key={m.id}>{m.name} - {m.position}</li>)}
            </ul>
          </div>
          <div className="flex justify-end mt-4">
            <Button variant="destructive" onClick={() => setShowDeleteDialog(true)}>Eliminar Proyecto</Button>
          </div>
        </DialogContent>
      </Dialog>
      
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Eliminar proyecto?</AlertDialogTitle>
            <AlertDialogDescription>Esta acción no se puede deshacer.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>Eliminar</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}