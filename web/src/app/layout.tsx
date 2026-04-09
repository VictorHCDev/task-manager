import type { Metadata } from "next";
import "./globals.css";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "TaskBoard",
  description: "Projeto Full Stack com Next.js,.Net, PostgreSQL e JWT",
};

export default function RootLayout({ children }: {children: ReactNode}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
