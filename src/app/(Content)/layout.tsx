import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar";
import { ThemeLogo } from "@/components/ui/ThemeLogo";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />

      <main className="flex-1 p-2 min-h-screen">
        <div className="p-2">
          <ThemeLogo width={120} height={120} />
        </div>{children}
      </main>
    </SidebarProvider>
  )
}