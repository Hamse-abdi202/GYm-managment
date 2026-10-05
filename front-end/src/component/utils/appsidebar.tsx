"use client";

import * as React from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import {
  IconChartBar,
  IconChartBarOff,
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
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

import { NavUser } from "./nav-user";

const navItems = [
  { title: "Dashboard", url: "/dashboard/Reports", icon: IconChartBar },
  { title: "Members", url: "/dashboard/members", icon: IconUsers },
  { title: "Memberplan", url: "/dashboard/ListMemberPlan", icon: IconUsers },
  { title: "Trainers", url: "/dashboard/trainers", icon: IconUsers },
  { title: "Memeberclass", url: "/dashboard/ListMemberClasses", icon: IconChartBar },
  { title: "payments", url: "/dashboard/MonthlyFee", icon: IconChartBar },
  { title: "Page", url: "/dashboard/Page", icon: IconChartBar },
  { title: "Membclassreport", url: "/dashboard/Membclassreport", icon: IconChartBar },
  { title: "Reportss==", url: "/dashboard/Reportss", icon: IconChartBarOff },
];

const classItems = [
  { title: "AllClasses", url: "/dashboard/ListClasses" },
  // { title: "Attendace", url: "/dashboard/AttendaceReport" },
  { title: "Attendace", url: "/dashboard/Attendace" },
  { title: "Memeberclass", url: "/dashboard/ListMemberClasses" },
  { title: "ListAttendace", url: "/dashboard/ListAttendace"},
];

export function AppSidebar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader className="border-b border-neutral-800 px-3 py-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild className="h-12 rounded-xl px-3">
              <Link to="/dashboard">
                <div className="flex size-9 items-center justify-center rounded-lg bg-white text-black">
                  <IconInnerShadowTop className="size-5" />
                </div>

                <div className="flex flex-col">
                  <span className="text-sm font-bold text-white">GYM PRO</span>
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
        <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
          Main Menu
        </p>

        <SidebarMenu>
          {navItems.slice(0, 4).map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton asChild className="mb-1 h-10 rounded-lg text-neutral-400 hover:bg-neutral-900 hover:text-white">
                <Link to={item.url}>
                  <item.icon className="size-4" />
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}

          <Collapsible>
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton className="mb-1 h-10 rounded-lg text-neutral-400 hover:bg-neutral-900 hover:text-white">
                  <IconListDetails className="size-4" />
                  <span>Classes</span>
                  <ChevronDown className="ml-auto size-4" />
                </SidebarMenuButton>
              </CollapsibleTrigger>

              <CollapsibleContent>
                <SidebarMenu className="ml-4 border-l border-neutral-800 pl-2">
                  {classItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild className="h-9 text-neutral-500 hover:bg-neutral-900 hover:text-white">
                        <Link to={item.url}>{item.title}</Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>

          {navItems.slice(4).map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton asChild className="mb-1 h-10 rounded-lg text-neutral-400 hover:bg-neutral-900 hover:text-white">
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