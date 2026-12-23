import { Hourglass, LayoutDashboard, UsersIcon } from "lucide-react"

import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { SidebarNavButton } from "./sidebar-nav-button"

export function NavMain() {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>Platform</SidebarGroupLabel>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarNavButton
            icon={LayoutDashboard}
            label="Overview"
            description="Summary of the platform's activity"
            to="/dashboard"
          />
        </SidebarMenuItem>

        <SidebarMenuItem>
          <SidebarNavButton
            icon={UsersIcon}
            label="Customers"
            description="Manage customer organizations"
            to="/dashboard/customers"
          />
        </SidebarMenuItem>

        <SidebarMenuItem>
          <SidebarNavButton
            icon={Hourglass}
            label="Waitlist"
            description="People waiting for access"
            to="/dashboard/waitlist"
          />
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  )
}
