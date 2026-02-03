"use client";

import { Users, ShoppingCart, Settings, User, } from "lucide-react";
import { Sidebar, useSidebar, SidebarTrigger, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarFooter, SidebarMenuAction } from "@/components/ui/sidebar";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { SidebarUserFooter } from "./SidebarUserFooter";


// Define los items del menú
const menuItems = [
  {
    title: "Competidores",
    icon: Users,
    url: "Competidores",
  },
  {
    title: "Pedidos",
    icon: ShoppingCart,
    url: "Pedidos",
  }
];

export function AppSidebar() {
  const { setOpen , open} = useSidebar();

  return (
    <Sidebar
  collapsible="icon"
  className="border-r border-sidebar-border shadow-lg"
>


      <SidebarHeader className="px-2 py-2">
        <div className={open ? "grid grid-cols-[1fr_auto] items-center gap-2" : "flex flex-col gap-2"}>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                size="lg"
                asChild
                className="group-data-[collapsible=icon]:justify-center"
              >
                <Link href="/" className="flex items-center gap-3">
                  <div className="flex aspect-square size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold">
                    F
                  </div>

                  <div className="grid text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
                    <span className="truncate font-semibold">Fleb</span>
                    <span className="truncate text-xs text-muted-foreground">
                      System
                    </span>
                  </div>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>

          {/* Chevron */}
          <SidebarTrigger className="shrink-0" />
        </div>
      </SidebarHeader>


      <SidebarContent >
        <SidebarGroup  >
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    tooltip={item.title}
                    asChild
                    className="
    group-data-[collapsible=icon]:justify-center
    group-data-[collapsible=icon]:px-0
  "
                  >

                    <Link
                      href={item.url}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3"
                    >
                      <item.icon className="size-5" />
                      <span className="text-sm group-data-[collapsible=icon]:hidden">
                        {item.title}
                      </span>
                    </Link>

                  </SidebarMenuButton>

                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarUserFooter />

    </Sidebar>
  );
}