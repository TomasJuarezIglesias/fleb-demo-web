import Sidebar from "@/components/layout/Sidebar";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      <Sidebar />
       <div className="absolute top-0 right-0">
              <ThemeToggle />
            </div>
      <main className="flex-1 min-w-0 overflow-auto p-6">{children}</main>
    </div>
  );
}