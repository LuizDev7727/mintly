import { getIntegrationsHttp } from "@/http/integration/get-integrations.http";
import { useQuery } from "@tanstack/react-query";
import { createFileRoute, useParams } from "@tanstack/react-router";
import { CreatePostsWorkspace } from "./-components/create-posts-workspace";

export const Route = createFileRoute(
  "/orgs/$slug/channels/$channel/create-upload/v2/",
)({
  head: () => ({
    meta: [
      { title: "Create posts | Mintly" },
      { name: "description", content: "Create posts for your channel" },
    ],
  }),
  component: CreatePostsV2Page,
});

// Versão só de interface da criação de posts. A página atual (`create-upload`)
// continua sendo a que envia de verdade.
function CreatePostsV2Page() {
  const { slug, channel } = useParams({
    from: "/orgs/$slug/channels/$channel",
  });

  const { data } = useQuery({
    queryKey: ["integrations", slug, channel],
    queryFn: () => getIntegrationsHttp({ orgSlug: slug, channelId: channel }),
  });

  if (!data) {
    return null;
  }

  return <CreatePostsWorkspace integrations={data.integrations} />;
}
