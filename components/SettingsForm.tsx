// components/SettingsForm.tsx
"use client";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { toast } from "sonner";

export function SettingsForm() {
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState({
    siteName: "Dashboard Pro",
    adminEmail: "admin@example.com",
    notificationsEnabled: true,
    language: "es",
    theme: "light",
    itemsPerPage: "10",
  });
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLoading(false);
    setSaved(true);
    toast.success("Configuración guardada");
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <Card>
      <CardHeader><CardTitle>Configuración</CardTitle><CardDescription>Preferencias de la aplicación</CardDescription></CardHeader>
      <CardContent className="space-y-6">
        {saved && <Alert><AlertDescription>✅ Configuración guardada exitosamente</AlertDescription></Alert>}
        
        <div className="grid gap-4">
          <div><Label>Nombre del sitio</Label><Input value={settings.siteName} onChange={e => setSettings({...settings, siteName: e.target.value})} /></div>
          <div><Label>Email administrador</Label><Input type="email" value={settings.adminEmail} onChange={e => setSettings({...settings, adminEmail: e.target.value})} /></div>
          <div className="flex items-center justify-between"><Label>Notificaciones</Label><Switch checked={settings.notificationsEnabled} onCheckedChange={c => setSettings({...settings, notificationsEnabled: c})} /></div>
          <div><Label>Idioma</Label><Select onValueChange={v => setSettings({...settings, language: v})} value={settings.language}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="es">Español</SelectItem><SelectItem value="en">English</SelectItem></SelectContent></Select></div>
          <div><Label>Tema</Label><Select onValueChange={v => setSettings({...settings, theme: v})} value={settings.theme}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="light">Claro</SelectItem><SelectItem value="dark">Oscuro</SelectItem><SelectItem value="system">Sistema</SelectItem></SelectContent></Select></div>
          <div><Label>Elementos por página</Label><Select onValueChange={v => setSettings({...settings, itemsPerPage: v})} value={settings.itemsPerPage}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="5">5</SelectItem><SelectItem value="10">10</SelectItem><SelectItem value="20">20</SelectItem><SelectItem value="50">50</SelectItem></SelectContent></Select></div>
        </div>
        
        <Button onClick={handleSave} disabled={loading}>{loading && <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />}Guardar Configuración</Button>
      </CardContent>
    </Card>
  );
}