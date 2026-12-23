import type { ReactNode } from "react"
import { TooltipProvider } from "./components/ui/tooltip"
import { QueryClientProvider } from "@tanstack/react-query"
import { queryClient } from "./lib/react-query"
import { NuqsAdapter } from "nuqs/adapters/tanstack-router";
import { ThemeProvider } from "./components/theme-provider";

type ProvidersProps = {
  children: ReactNode
}

export function Providers({ children }: ProvidersProps) {
  return (
    <>
      <TooltipProvider>
        <QueryClientProvider client={queryClient}>
          <NuqsAdapter>
            <ThemeProvider defaultTheme="system" storageKey="mintly-admin-ui-theme">
              {children}
            </ThemeProvider>
          </NuqsAdapter>
        </QueryClientProvider>
      </TooltipProvider>
    </>
  )
}
