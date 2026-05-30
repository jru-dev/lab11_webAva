// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Dashboard de Proyectos",
  description: "Aplicación de gestión de proyectos con Next.js y shadcn/ui",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body>
        {children}
        <Toaster
          theme="dark"
          richColors
          position="top-right"
          toastOptions={{ duration: 3000 }}
        />
      </body>
    </html>
  );
}