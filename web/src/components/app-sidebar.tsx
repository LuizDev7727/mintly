import type { ComponentProps } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from "./ui/sidebar";
import { ChannelSwitcher } from "./channel-switcher";
import { NavMain } from "./nav-main";
import { useMatch } from "@tanstack/react-router";
import { NavChannels } from "./nav-channels";
import { NavUser } from "./nav-user";
import { Search } from "./search";
import { PendingInvites } from "./pending-invites";
import { useScrollFade } from "@/hooks/use-scroll-fade";

type AppSidebarProps = ComponentProps<typeof Sidebar>;

export function AppSidebar({ ...props }: AppSidebarProps) {
  const { ref: contentRef } = useScrollFade<HTMLDivElement>();

  const matchRoute = useMatch({
    from: "/orgs/$slug/channels/$channel",
    shouldThrow: false,
  });

  const isChannelRoute = !!matchRoute;

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader className="h-14 flex-row items-center gap-1 px-3 group-data-[collapsible=icon]:h-auto group-data-[collapsible=icon]:flex-col group-data-[collapsible=icon]:px-2 group-data-[collapsible=icon]:py-3">
        <div className="min-w-0 flex-1 group-data-[collapsible=icon]:flex-none">
          <ChannelSwitcher />
        </div>
        <PendingInvites />
        {/* Recolhida, a barra vira uma coluna de ícones com o botão de recolher no topo. */}
        <SidebarTrigger className="text-muted-foreground group-data-[collapsible=icon]:order-first" />
      </SidebarHeader>

      <SidebarContent
        ref={contentRef}
        className="[mask-image:linear-gradient(to_bottom,transparent,black_var(--fade-top,0px),black_calc(100%-var(--fade-bottom,0px)),transparent)]"
      >
        <div className="px-2">
          <Search />
        </div>
        <NavMain />
        {isChannelRoute && (
          <>
            <SidebarSeparator className="mx-3 w-auto" />
            <NavChannels />
          </>
        )}
      </SidebarContent>

      <SidebarFooter>
        <NavUser />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
