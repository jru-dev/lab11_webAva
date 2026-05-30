// components/TeamCRUD.tsx
"use client";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { teamMembers, projects, TeamMember } from "@/lib/store";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { toast } from "sonner";

type FormData = {
  userId: string;
  name: string;
  email: string;
  position: string;
  birthdate: string;
  phone: string;
  projectId: string;
  isActive: boolean;
  role: TeamMember["role"];
};

const emptyForm: FormData = {
  userId: "",
  name: "",
  email: "",
  position: "",
  birthdate: "",
  phone: "",
  projectId: "",
  isActive: true,
  role: "developer",
};

export function TeamCRUD() {
  const [members, setMembers] = useState(teamMembers);
  const [open, setOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const [formData, setFormData] = useState<FormData>(emptyForm);
  const [date, setDate] = useState<Date>();

  const handleSave = () => {
    if (!formData.name || !formData.email || !formData.position) {
      toast.error("Completa los campos requeridos");
      return;
    }

    if (editingMember) {
      const index = members.findIndex((m) => m.id === editingMember.id);
      if (index !== -1)
        members[index] = {
          ...members[index],
          ...formData,
          birthdate: date?.toISOString().split("T")[0] ?? formData.birthdate,
        };
      toast.success("Miembro actualizado");
    } else {
      const newMember: TeamMember = {
        id: String(members.length + 1),
        ...formData,
        birthdate: date?.toISOString().split("T")[0] ?? new Date().toISOString().split("T")[0],
      };
      members.push(newMember);
      toast.success("Miembro agregado");
    }
    setMembers([...members]);
    setOpen(false);
    resetForm();
  };

  const handleDelete = (id: string) => {
    const index = members.findIndex((m) => m.id === id);
    if (index !== -1) members.splice(index, 1);
    setMembers([...members]);
    toast.success("Miembro eliminado");
  };

  const resetForm = () => {
    setEditingMember(null);
    setFormData(emptyForm);
    setDate(undefined);
  };

  const openEdit = (member: TeamMember) => {
    setEditingMember(member);
    setFormData({
      userId: member.userId,
      name: member.name,
      email: member.email,
      position: member.position,
      birthdate: member.birthdate,
      phone: member.phone,
      projectId: member.projectId,
      isActive: member.isActive,
      role: member.role,
    });
    setDate(member.birthdate ? new Date(member.birthdate) : undefined);
    setOpen(true);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Miembros del Equipo</CardTitle>
          <CardDescription>CRUD completo de miembros</CardDescription>
        </div>
        <Dialog open={open} onOpenChange={(v) => { if (!v) resetForm(); setOpen(v); }}>
          <DialogTrigger asChild>
            <Button>+ Agregar Miembro</Button>
          </DialogTrigger>
          <DialogContent className="max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingMember ? "Editar" : "Nuevo"} Miembro</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div>
                <Label>Nombre *</Label>
                <Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
              </div>
              <div>
                <Label>Email *</Label>
                <Input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
              </div>
              <div>
                <Label>Posición *</Label>
                <Input value={formData.position} onChange={(e) => setFormData({ ...formData, position: e.target.value })} />
              </div>
              <div>
                <Label>Teléfono</Label>
                <Input value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
              </div>
              <div>
                <Label>Fecha Nacimiento</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline">{date ? format(date, "PPP") : "Seleccionar"}</Button>
                  </PopoverTrigger>
                  <PopoverContent>
                    <Calendar mode="single" selected={date} onSelect={setDate} />
                  </PopoverContent>
                </Popover>
              </div>
              <div>
                <Label>Proyecto</Label>
                <Select onValueChange={(v) => setFormData({ ...formData, projectId: v })} value={formData.projectId}>
                  <SelectTrigger><SelectValue placeholder="Seleccionar" /></SelectTrigger>
                  <SelectContent>
                    {projects.map((p) => (
                      <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Rol</Label>
                <Select
                  onValueChange={(v) => setFormData({ ...formData, role: v as TeamMember["role"] })}
                  value={formData.role}
                >
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="developer">Developer</SelectItem>
                    <SelectItem value="designer">Designer</SelectItem>
                    <SelectItem value="manager">Manager</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>Cancelar</Button>
              <Button onClick={handleSave}>Guardar</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {members.map((member) => (
            <div key={member.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <p className="font-medium">{member.name}</p>
                <p className="text-sm text-muted-foreground">{member.position} - {member.email}</p>
                <p className="text-xs">Tel: {member.phone} | Proyecto: {projects.find((p) => p.id === member.projectId)?.name ?? "Sin asignar"}</p>
              </div>
              <div className="flex gap-2">
                <Badge variant={member.isActive ? "default" : "secondary"}>
                  {member.isActive ? "Activo" : "Inactivo"}
                </Badge>
                <Button variant="outline" size="sm" onClick={() => openEdit(member)}>Editar</Button>
                <Button variant="destructive" size="sm" onClick={() => handleDelete(member.id)}>Eliminar</Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}