// components/ProjectForm.tsx
"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Checkbox } from "@/components/ui/checkbox";
import { projects, teamMembers } from "@/lib/store";
import { toast } from "sonner";

export function ProjectForm({ onProjectCreated }: { onProjectCreated?: () => void }) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    priority: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.category || !formData.priority) {
      setError("Por favor completa los campos requeridos");
      return;
    }
    
    setLoading(true);
    setError("");
    
    // Simular petición al backend
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const newProject = {
      id: String(projects.length + 1),
      ...formData,
      status: "Planificado",
      progress: 0,
      team: selectedMembers.length,
      teamMembers: selectedMembers,
    };
    projects.push(newProject);
    
    setLoading(false);
    setFormData({ name: "", description: "", category: "", priority: "" });
    setSelectedMembers([]);
    setOpen(false);
    toast.success("Proyecto creado exitosamente");
    onProjectCreated?.();
  };

  const handleDelete = (id: string) => {
    const index = projects.findIndex(p => p.id === id);
    if (index !== -1) projects.splice(index, 1);
    toast.success("Proyecto eliminado");
    onProjectCreated?.();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-gradient-to-r from-purple-600 to-blue-500">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mr-2 h-4 w-4">
            <path d="M5 12h14" /><path d="M12 5v14" />
          </svg>
          Nuevo Proyecto
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Crear Nuevo Proyecto</DialogTitle>
            <DialogDescription>Completa la información del proyecto.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            
            <div className="grid gap-2">
              <Label>Nombre del Proyecto <span className="text-red-500">*</span></Label>
              <Input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
            </div>
            
            <div className="grid gap-2">
              <Label>Descripción</Label>
              <Input value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} />
            </div>
            
            <div className="grid gap-2">
              <Label>Categoría <span className="text-red-500">*</span></Label>
              <Select onValueChange={(v) => setFormData({...formData, category: v})}>
                <SelectTrigger><SelectValue placeholder="Selecciona" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="web">Desarrollo Web</SelectItem>
                  <SelectItem value="mobile">Desarrollo Mobile</SelectItem>
                  <SelectItem value="design">Diseño</SelectItem>
                  <SelectItem value="marketing">Marketing</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid gap-2">
              <Label>Prioridad <span className="text-red-500">*</span></Label>
              <Select onValueChange={(v) => setFormData({...formData, priority: v})}>
                <SelectTrigger><SelectValue placeholder="Selecciona" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Baja</SelectItem>
                  <SelectItem value="medium">Media</SelectItem>
                  <SelectItem value="high">Alta</SelectItem>
                  <SelectItem value="urgent">Urgente</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid gap-2">
              <Label>Miembros del Equipo</Label>
              <div className="space-y-2 border rounded-md p-3">
                {teamMembers.map(member => (
                  <div key={member.id} className="flex items-center gap-2">
                    <Checkbox checked={selectedMembers.includes(member.id)} onCheckedChange={(c) => {
                      if (c) setSelectedMembers([...selectedMembers, member.id]);
                      else setSelectedMembers(selectedMembers.filter(m => m !== member.id));
                    }} />
                    <span>{member.name} - {member.position}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancelar</Button>
            <Button type="submit" disabled={loading}>
              {loading && <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />}
              Crear Proyecto
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}