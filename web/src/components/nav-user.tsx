import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Ellipsis, LogOut } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { authClient } from "@/lib/auth";
import { getInitials } from "@/utils/get-initials";
import { AccountOrganizations } from "./account-organizations";
import { SwitchViewMode } from "./switch-view-mode";
import { ThemeToggle } from "./theme-toggle";
import { UpdateProfileDialog } from "./update-profile-dialog";

export function NavUser() {
  const navigate = useNavigate();
  const { data: session, isPending } = authClient.useSession();
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function handleSignOut() {
    setIsSigningOut(true);

    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          navigate({
            to: "/",
          });
        },
        onError: () => {
          setIsSigningOut(false);
        },
      },
    });
  }

  if (isPending) {
    return (
      <div className="flex h-12 items-center gap-2 px-2">
        <Skeleton className="size-8 shrink-0 rounded-full" />
        <Skeleton className="h-3.5 w-24 group-data-[collapsible=icon]:hidden" />
      </div>
    );
  }

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              data-signing-out={isSigningOut}
              className="h-12 cursor-pointer gap-2 data-[signing-out=true]:pointer-events-none data-[signing-out=true]:opacity-60 data-[state=open]:bg-sidebar-accent group-data-[collapsible=icon]:p-1!"
            >
              <Avatar size="sm" className="rounded-lg">
                {session?.user.image && (
                  <AvatarImage
                    src={session.user.image}
                    alt={session.user.name}
                  />
                )}
                <AvatarFallback className="rounded-lg">
                  {getInitials(session?.user.name ?? "CN")}
                </AvatarFallback>
              </Avatar>
              <span className="min-w-0 flex-1 truncate text-sm font-medium">
                {session?.user.name}
              </span>
              {isSigningOut ? (
                <Spinner className="size-4 text-muted-foreground" />
              ) : (
                <Ellipsis className="size-4 text-muted-foreground" />
              )}
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            side="top"
            align="start"
            sideOffset={8}
            className="w-72 rounded-xl p-1"
          >
            <AccountOrganizations />

            <DropdownMenuSeparator />

            <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">
              Account
            </DropdownMenuLabel>
            <DropdownMenuGroup>
              <UpdateProfileDialog
                bio={session?.user.bio ?? null}
                logo={session?.user.image ?? null}
                name={session?.user.name ?? ""}
              />
              <div className="flex items-center justify-between gap-2 px-2 py-1.5 text-sm">
                <span>Switch view</span>
                <SwitchViewMode />
              </div>
              <div className="flex items-center justify-between gap-2 px-2 py-1.5 text-sm">
                <span>Theme</span>
                <ThemeToggle />
              </div>
            </DropdownMenuGroup>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              disabled={isSigningOut}
              onSelect={(event) => {
                event.preventDefault();
                handleSignOut();
              }}
              className="cursor-pointer gap-2 p-2"
            >
              {isSigningOut ? (
                <>
                  <Spinner className="size-4" />
                  Signing out...
                </>
              ) : (
                <>
                  <LogOut className="size-4" />
                  Sign out
                </>
              )}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
