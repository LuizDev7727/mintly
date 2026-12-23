import { DangerZone } from "@/components/danger-zone";
import { ConfirmDeleteOrganizationDialog } from "./confirm-delete-organization-dialog";

type DeleteOrganizationProps = {
  name: string;
  slug: string;
};

export function DeleteOrganization({ name, slug }: DeleteOrganizationProps) {
  return (
    <DangerZone
      title="Delete organization"
      description="Permanently remove your organization and everything in it."
      warning="Deleting this organization will also remove its channels and posts"
      hint="Make sure you have downloaded anything you want to keep."
    >
      <ConfirmDeleteOrganizationDialog name={name} slug={slug} />
    </DangerZone>
  );
}
