"use client";

import * as React from "react";
import { Link } from "react-router-dom";
import {
  IconChartBar,
  IconDashboard,
  IconInnerShadowTop,
  IconListDetails,
  IconUsers,
} from "@tabler/icons-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import { NavUser } from "./nav-user";

const data = {
  navMain: [
    // {
    //   title: "Dashboard",
    //   url: "/dashboard/Dashboard",
    //   icon: IconDashboard,
    // },
    {
       title: "Dashbourd",
      url: "/dashboard/Reports",
      icon: IconChartBar,
      
    },
    {
      title: "Members",
      url: "/dashboard/members",
      icon: IconUsers,
    },
    // {
    //   title: "Memberplan",
    //   url: "/dashboard/ListMemberPlan",
    //   icon: IconUsers,
    // },
    {
      title: "Trainers",
      url: "/dashboard/trainers",
      icon: IconUsers,
    },
    {
      title: "Classes",
      url: "/dashboard/ListClasses",
      icon: IconListDetails,
    },
    {
      title: "Memeberclass",
      url: "/dashboard/ListMemberClasses",
      icon: IconChartBar,
    },
    {
      title: "Mountltfe",
      url: "/dashboard/MonthlyFee",
      icon: IconChartBar,
    },
    
  ],
};

export function AppSidebar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar
      collapsible="offcanvas"
      className="border-r border-neutral-800 bg-neutral-950"
      {...props}
    >
      <SidebarHeader className="border-b border-neutral-800 px-3 py-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="h-12 rounded-xl px-3 hover:bg-neutral-900"
            >
              <Link to="/dashboard">
                <div className="flex size-9 items-center justify-center rounded-lg bg-white text-black">
                  <IconInnerShadowTop className="size-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-white">
                    GYM PRO
                  </span>
                  <span className="text-[11px] text-neutral-500">
                    Management System
                  </span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="px-2 py-4">
        <div className="mb-2 px-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
            Main Menu
          </p>
        </div>

        <SidebarMenu>
          {data.navMain.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                tooltip={item.title}
                className="mb-1 h-10 rounded-lg text-neutral-400 hover:bg-neutral-900 hover:text-white"
              >
                <Link to={item.url}>
                  <item.icon className="size-4" />
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="border-t border-neutral-800 bg-neutral-950 pt-2">
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  );
}
