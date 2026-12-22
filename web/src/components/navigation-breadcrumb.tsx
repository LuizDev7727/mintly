import { Fragment, type ReactNode } from "react";
import { Link, useMatches, useParams } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  Activity,
  Bot,
  Building,
  ChartPieIcon,
  Clapperboard,
  LayoutDashboard,
  Settings2Icon,
  Toolbox,
  TvMinimal,
  UsersIcon,
  Video,
  Webhook,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { getActiveOrganizationHttp } from "@/http/organization/get-active-organization.http";
import { getChannelsHttp } from "@/http/channel/get-channels.http";
import { formatBreadcrumbLabel } from "@/utils/format-breadcrumb-label";
import { ChannelAvatar } from "./channel-avatar";

type Crumb = {
  key: string;
  label: string;
  icon?: ReactNode;
  link?: { to: string; params: Record<string, string> };
};

// Mesmos ícones da sidebar. A rota mais específica que casar (prefixo) vence.
const PAGE_ICONS: Record<string, LucideIcon> = {
  "/orgs/$slug": LayoutDashboard,
  "/orgs/$slug/channels": TvMinimal,
  "/orgs/$slug/usage": ChartPieIcon,
  "/orgs/$slug/activities": Activity,
  "/orgs/$slug/webhooks": Webhook,
  "/orgs/$slug/members": UsersIcon,
  "/orgs/$slug/settings": Settings2Icon,
  "/orgs/$slug/channels/$channel": Video,
  "/orgs/$slug/channels/$channel/projects": Clapperboard,
  "/orgs/$slug/channels/$channel/brand-kit": Toolbox,
  "/orgs/$slug/channels/$channel/ai": Bot,
  "/orgs/$slug/channels/$channel/integrations": Workflow,
  "/orgs/$slug/channels/$channel/settings": Settings2Icon,
};

function getPageIcon(routeId: string | undefined): LucideIcon | undefined {
  if (!routeId) {
    return undefined;
  }

  const normalizedRouteId = routeId.replace(/\/$/, "");

  const matchedPath = Object.keys(PAGE_ICONS)
    .filter(
      (path) =>
        normalizedRouteId === path || normalizedRouteId.startsWith(`${path}/`),
    )
    .sort((a, b) => b.length - a.length)[0];

  // Post aberto e criação de post ficam em `channels/$channel/...` e usam o ícone de Posts.
  return matchedPath ? PAGE_ICONS[matchedPath] : undefined;
}

export function NavigationBreadcrumb() {
  const { slug } = useParams({ from: "/orgs/$slug" });
  // Fora de um canal (rotas da organização) não há `channel` na URL.
  const { channel: channelId } = useParams({ strict: false });

  const pageTitle = useMatches({
    select: (matches) => {
      const title = matches
        .flatMap((match) => match.meta ?? [])
        .findLast((meta) => meta && "title" in meta)?.title;

      return title?.replace(/\s*\|\s*Mintly$/, "");
    },
  });

  const pageRouteId = useMatches({
    select: (matches) => matches.at(-1)?.routeId,
  });

  const { data: activeOrganization } = useQuery({
    queryKey: ["active-organization"],
    queryFn: getActiveOrganizationHttp,
    refetchOnWindowFocus: false,
  });

  const { data: channelsData } = useQuery({
    queryKey: ["channels", slug],
    queryFn: () => getChannelsHttp({ orgSlug: slug }),
    enabled: !!channelId,
  });

  const organization =
    activeOrganization?.organization.slug === slug
      ? activeOrganization.organization
      : undefined;
  const channel = channelsData?.channels.find((item) => item.id === channelId);

  const PageIcon = getPageIcon(pageRouteId);

  // Nomes de organização e canal vêm do usuário: aparecem como foram escritos.
  const crumbs: Crumb[] = [
    {
      key: "organization",
      label: organization
        ? `${organization.name}'s workspace`
        : formatBreadcrumbLabel(slug),
      icon: <Building aria-hidden="true" className="size-4 shrink-0" />,
      link: { to: "/orgs/$slug", params: { slug } },
    },
  ];

  if (channelId && channel) {
    crumbs.push({
      key: "channel",
      label: channel.name,
      icon: <ChannelAvatar channelId={channel.id} className="size-4" />,
      link: {
        to: "/orgs/$slug/channels/$channel",
        params: { slug, channel: channelId },
      },
    });
  }

  crumbs.push({
    key: "page",
    label: formatBreadcrumbLabel(pageTitle ?? "My Posts"),
    icon: PageIcon && (
      <PageIcon aria-hidden="true" className="size-4 shrink-0" />
    ),
  });

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1;

          return (
            <Fragment key={crumb.key}>
              <BreadcrumbItem className="min-w-0">
                {isLast || !crumb.link ? (
                  <BreadcrumbPage className="inline-flex min-w-0 items-center gap-1.5 font-medium">
                    {crumb.icon}
                    <span className="truncate">{crumb.label}</span>
                  </BreadcrumbPage>
                ) : (
                  <BreadcrumbLink
                    asChild
                    className="inline-flex min-w-0 items-center gap-1.5"
                  >
                    <Link to={crumb.link.to} params={crumb.link.params}>
                      {crumb.icon}
                      <span className="truncate">{crumb.label}</span>
                    </Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {!isLast && <BreadcrumbSeparator />}
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
