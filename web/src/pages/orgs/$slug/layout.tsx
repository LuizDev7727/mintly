import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { authClient } from "@/lib/auth";
import { getOnboardingHttp } from "@/http/onboarding/get-onboarding.http";
import { NavigationBreadcrumb } from "@/components/navigation-breadcrumb";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { SupportChat } from "@/components/support-chat";
import { useBoolVariation } from "@launchdarkly/react-sdk";
import { LaunchDarklyIdentify } from "@/components/launchdarkly-identify";

export const Route = createFileRoute("/orgs/$slug")({
  beforeLoad: async () => {
    const { data: session } = await authClient.getSession();

    const isSessionEmpty = session === null;

    if (isSessionEmpty) {
      throw redirect({ to: "/" });
    }

    // The app is blocked until the user finishes the onboarding.
    const { completed } = await getOnboardingHttp();

    if (!completed) {
      throw redirect({ to: "/sign-up/onboarding" });
    }
  },
  component: OrganizationLayout,
});

function OrganizationLayout() {

  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const isSupportChatEnabled = useBoolVariation("ai-chat", false)

  return (
    <SidebarProvider>
      <LaunchDarklyIdentify />
      <AppSidebar />
      <SidebarInset>
        <header className="sticky top-0 z-10 flex items-center justify-between bg-sidebar h-14 shrink-0 gap-2 pr-4">
          <div className="flex min-w-0 items-center gap-x-2 px-4">
            {/* No desktop o botão fica no cabeçalho da sidebar; no mobile ela é um painel e precisa de um gatilho fora dele. */}
            <SidebarTrigger className="md:hidden" />
            <NavigationBreadcrumb/>
          </div>
          <div className="flex items-center gap-x-3">
            {isSupportChatEnabled && (
              <Button
                variant="ghost"
                size="icon-sm"
                data-active={isSupportOpen}
                onClick={() => setIsSupportOpen((open) => !open)}
              >
                <Sparkles />
                <span className="sr-only">Ask Mintly</span>
              </Button>
            )}
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
          <Outlet />
        </div>
      </SidebarInset>
      {isSupportChatEnabled && (
        <SupportChat open={isSupportOpen} onOpenChange={setIsSupportOpen} />
      )}
    </SidebarProvider>
  );
}
