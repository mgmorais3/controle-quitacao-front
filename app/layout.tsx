import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import TopNav from "./components/TopNav";
import { QueryProvider } from "./components/QueryProvider";
import Sidebar from "./components/Sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Controle de Quitação",
  description: "Sistema de controle financeiro e notificações para associados",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} min-h-full antialiased`}
    >
      <body className="min-h-full bg-slate-950 text-slate-100 font-sans flex flex-col">
        <QueryProvider>
          <TopNav />
          <div className="flex flex-1">
            <Sidebar />
            <main className="flex-1 p-4">
              {children}
            </main>
          </div>
        </QueryProvider>
      </body>
    </html>
  );
}
