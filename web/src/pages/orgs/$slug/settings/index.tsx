import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { GeneralTab } from "./-components/general/general-tab";
import { getActiveOrganizationHttp } from "@/http/organization/get-active-organization.http";

export const Route = createFileRoute("/orgs/$slug/settings/")({
  head: () => ({
    meta: [
      { title: "Settings | Mintly" },
      { name: "description", content: "Organization settings." },
    ],
  }),
  component: SettingsPage,
});

function SettingsPage() {
  const { data } = useQuery({
    queryKey: ["active-organization"],
    queryFn: getActiveOrganizationHttp,
  });

  const organization = data?.organization;

  return (
    <div className="mx-auto flex w-full max-w-160 flex-1 flex-col gap-6 pt-2">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold">Organization</h1>
        <p className="text-sm text-muted-foreground">
          Manage the name, logo and public page of your organization.
        </p>
      </div>

      {organization && (
        <GeneralTab
          key={organization.id}
          name={organization.name}
          slug={organization.slug}
          logoUrl={organization.logo}
        />
      )}
    </div>
  );
}
