"use client"

import { useEffect } from "react"

import {
  IconCreditCard,
  IconDotsVertical,
  IconLogout,
  IconNotification,
  IconUserCircle,
} from "@tabler/icons-react"

import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"

import { useLoginStore } from "@/store/login"

export function NavUser() {
  const { isMobile } = useSidebar()

  const {
    user,
    WhoAMI,
  } = useLoginStore()

  useEffect(() => {
    WhoAMI()
  }, [WhoAMI])

  if (!user) {
    return null
  }

  // Hamse Abdi -> HA
  const initials = user.full_name
    .split(" ")
    .filter(Boolean)
    .map((name) => name[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>

          {/* USER BUTTON */}
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="
                mx-2 mb-2
                w-[calc(100%-16px)]
                rounded-xl
                border border-neutral-600
                bg-neutral-800
                px-3 py-2
                hover:bg-neutral-700
              "
            >
              {/* Avatar */}
              <Avatar className="h-9 w-9 shrink-0 rounded-lg">
                <AvatarFallback
                  className="
                    rounded-lg
                    bg-white
                    text-sm
                    font-bold
                    text-black
                  "
                >
                  {initials || "U"}
                </AvatarFallback>
              </Avatar>

              {/* User Information */}
              <div className="grid min-w-0 flex-1 text-left leading-tight">
                <span className="truncate text-sm font-semibold text-white">
                  {user.full_name}
                </span>

                <span className="truncate text-xs text-neutral-300">
                  {user.email}
                </span>
              </div>

              {/* More */}
              <IconDotsVertical className="ml-auto size-4 shrink-0 text-neutral-300" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>

          {/* DROPDOWN */}
          <DropdownMenuContent
            className="
              w-(--radix-dropdown-menu-trigger-width)
              min-w-56
              rounded-xl
              border border-neutral-600
              bg-neutral-900
              text-white
              shadow-xl
            "
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={6}
          >

            {/* USER HEADER */}
            <DropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-3 px-3 py-3">

                <Avatar className="h-10 w-10 rounded-lg">
                  <AvatarFallback
                    className="
                      rounded-lg
                      bg-white
                      font-bold
                      text-black
                    "
                  >
                    {initials || "U"}
                  </AvatarFallback>
                </Avatar>

                <div className="grid min-w-0 flex-1 text-left leading-tight">
                  <span className="truncate text-sm font-semibold text-white">
                    {user.full_name}
                  </span>

                  <span className="truncate text-xs text-neutral-400">
                    {user.email}
                  </span>
                </div>

              </div>
            </DropdownMenuLabel>

            <DropdownMenuSeparator className="bg-neutral-700" />

            {/* MENU */}
            <DropdownMenuGroup>

              <DropdownMenuItem
                className="
                  cursor-pointer
                  text-neutral-300
                  focus:bg-neutral-800
                  focus:text-white
                "
              >
                <IconUserCircle />
                Account
              </DropdownMenuItem>

              <DropdownMenuItem
                className="
                  cursor-pointer
                  text-neutral-300
                  focus:bg-neutral-800
                  focus:text-white
                "
              >
                <IconCreditCard />
                Billing
              </DropdownMenuItem>

              <DropdownMenuItem
                className="
                  cursor-pointer
                  text-neutral-300
                  focus:bg-neutral-800
                  focus:text-white
                "
              >
                <IconNotification />
                Notifications
              </DropdownMenuItem>

            </DropdownMenuGroup>

            <DropdownMenuSeparator className="bg-neutral-700" />

            {/* LOGOUT */}
            <DropdownMenuItem
              className="
                cursor-pointer
                text-red-400
                focus:bg-red-950
                focus:text-red-300
              "
            >
              <IconLogout />
              Log out
            </DropdownMenuItem>

          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}