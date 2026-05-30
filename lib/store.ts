// lib/store.ts
export interface TeamMember {
  id: string;
  userId: string;
  name: string;
  email: string;
  position: string;
  birthdate: string;
  phone: string;
  projectId: string;
  isActive: boolean;
  role: 'admin' | 'developer' | 'designer' | 'manager';
}

export interface Task {
  id: string;
  description: string;
  projectId: string;
  status: 'pending' | 'in-progress' | 'completed' | 'review';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  userId: string;
  dateline: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  category: string;
  priority: string;
  status: string;
  progress: number;
  team: number;
  teamMembers: string[];
}

// Datos iniciales
export const projects = [
  { id: '1', name: 'E-commerce Platform', description: 'Plataforma de comercio electrónico con Next.js', category: 'web', priority: 'high', status: 'En progreso', progress: 65, team: 5, teamMembers: ['1', '2'] },
  { id: '2', name: 'Mobile App', description: 'Aplicación móvil con React Native', category: 'mobile', priority: 'medium', status: 'En revisión', progress: 90, team: 3, teamMembers: ['3'] },
  { id: '3', name: 'Dashboard Analytics', description: 'Panel de análisis con visualizaciones', category: 'web', priority: 'high', status: 'Planificado', progress: 20, team: 4, teamMembers: ['4'] },
];

export const teamMembers: TeamMember[] = [
  { id: '1', userId: 'user1', name: 'María García', email: 'maria@example.com', position: 'Frontend Developer', birthdate: '1990-05-15', phone: '+1234567890', projectId: '1', isActive: true, role: 'developer' },
  { id: '2', userId: 'user2', name: 'Juan Pérez', email: 'juan@example.com', position: 'Backend Developer', birthdate: '1988-08-22', phone: '+1234567891', projectId: '1', isActive: true, role: 'developer' },
  { id: '3', userId: 'user3', name: 'Ana López', email: 'ana@example.com', position: 'UI/UX Designer', birthdate: '1995-03-10', phone: '+1234567892', projectId: '2', isActive: true, role: 'designer' },
  { id: '4', userId: 'user4', name: 'Carlos Ruiz', email: 'carlos@example.com', position: 'DevOps Engineer', birthdate: '1985-12-01', phone: '+1234567893', projectId: '3', isActive: true, role: 'manager' },
];

export const tasks: Task[] = [
  { id: '1', description: 'Implementar autenticación', projectId: '1', status: 'in-progress', priority: 'high', userId: '1', dateline: '2025-11-15' },
  { id: '2', description: 'Diseñar pantalla de perfil', projectId: '2', status: 'pending', priority: 'medium', userId: '3', dateline: '2025-11-20' },
  { id: '3', description: 'Configurar CI/CD', projectId: '3', status: 'completed', priority: 'high', userId: '4', dateline: '2025-11-10' },
];