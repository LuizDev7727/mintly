import { Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Building, Check, Plus } from "lucide-react";
import { getOrganizationsHttp } from "@/http/organization/get-organizations.http";
import { getActiveOrganizationHttp } from "@/http/organization/get-active-organization.http";
import { setActiveOrganizationHttp } from "@/http/organization/set-active-organization.http";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenuItem,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { CreateOrganizationForm } from "./create-organization-form";

export function AccountOrganizations() {
  const queryClient = useQueryClient();

  const { data: currentOrg } = useQuery({
    queryKey: ["active-organization"],
    queryFn: getActiveOrganizationHttp,
    refetchOnWindowFocus: false,
  });

  const { data, isLoading } = useQuery({
    queryKey: ["organizations"],
    queryFn: getOrganizationsHttp,
    enabled: !!currentOrg,
    refetchOnWindowFocus: false,
  });

  const { mutate: setSelectedOrg } = useMutation({
    mutationFn: setActiveOrganizationHttp,
    onSuccess: (_, variables) => {
      const selectedOrg = data?.organizations.find(
        (org) => org.slug === variables.organizationSlug,
      );

      queryClient.setQueryData(["active-organization"], () => ({
        organization: selectedOrg,
      }));
    },
  });

  const organizations = data?.organizations ?? [];
  const isOrganizationsLoading = isLoading || !data;

  return (
    <>
      <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">
        Organizations
      </DropdownMenuLabel>

      <div className="max-h-64 overflow-y-auto">
        {isOrganizationsLoading
          ? Array.from({ length: 2 }).map((_, index) => (
              <div key={index} className="flex items-center gap-2 p-2">
                <Skeleton className="size-6 rounded-md" />
                <Skeleton className="h-3.5 w-28" />
              </div>
            ))
          : organizations.map((org) => (
              <DropdownMenuItem
                key={org.id}
                asChild
                className="cursor-pointer gap-2 p-2"
              >
                <Link
                  to="/orgs/$slug"
                  params={{ slug: org.slug }}
                  onClick={() => setSelectedOrg({ organizationSlug: org.slug })}
                >
                  <div className="flex size-6 shrink-0 items-center justify-center rounded-md border">
                    <Building className="size-3.5" />
                  </div>
                  <span className="min-w-0 flex-1 truncate">{org.name}</span>
                  {org.slug === currentOrg?.organization.slug && (
                    <Check className="size-4 shrink-0" />
                  )}
                </Link>
              </DropdownMenuItem>
            ))}
      </div>

      <Dialog>
        <DialogTrigger asChild>
          <DropdownMenuItem
            className="cursor-pointer gap-2 p-2 text-muted-foreground"
            onSelect={(event) => event.preventDefault()}
          >
            <Plus className="size-4" />
            New organization
          </DropdownMenuItem>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Organization</DialogTitle>
            <DialogDescription>
              Create a new organization to group your channels and members.
            </DialogDescription>
          </DialogHeader>
          <CreateOrganizationForm />
        </DialogContent>
      </Dialog>
    </>
  );
}
