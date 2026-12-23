import { Button } from "@/components/ui/button";
import { Link, useParams } from "@tanstack/react-router";
import { CircleAlert } from "lucide-react";
import { NETWORK_LABEL, type NetworkProvider } from "./create-posts-types";

export function NetworkNotConnected({ provider }: { provider: NetworkProvider }) {
  const { slug, channel } = useParams({ from: "/orgs/$slug/channels/$channel" });
  const name = NETWORK_LABEL[provider];

  return (
    <div className="flex items-start gap-3 rounded-xl border border-destructive/40 bg-destructive/10 p-4">
      <CircleAlert className="mt-0.5 size-4 shrink-0 text-destructive" />
      <div className="space-y-2">
        <div>
          <p className="text-sm font-medium">{name} isn&apos;t connected</p>
          <p className="text-xs text-muted-foreground">
            Connect an account to post to {name}.
          </p>
        </div>
        <Button size="sm" variant="outline" asChild>
          <Link to="/orgs/$slug/channels/$channel/integrations" params={{ slug, channel }}>
            Connect {name}
          </Link>
        </Button>
      </div>
    </div>
  );
}
