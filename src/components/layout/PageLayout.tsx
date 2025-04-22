
import { ReactNode } from "react";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { SidebarProvider } from "@/components/ui/sidebar-provider";

type PageLayoutProps = {
  children: ReactNode;
  title: string;
};

export function PageLayout({ children, title }: PageLayoutProps) {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-bg-light">
        <Sidebar />
        <div className="flex-1 flex flex-col min-h-screen max-w-full">
          <Header title={title} />
          <main className="flex-1 p-4 md:p-6 overflow-auto">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
