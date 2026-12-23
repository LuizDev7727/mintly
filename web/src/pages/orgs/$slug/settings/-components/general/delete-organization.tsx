import { TriangleAlert } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { ConfirmDeleteOrganizationDialog } from "./confirm-delete-organization-dialog";

type DeleteOrganizationProps = {
  name: string;
  slug: string;
};

export function DeleteOrganization({ name, slug }: DeleteOrganizationProps) {
  return (
    <>
      <Separator />
      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-base font-semibold">Delete organization</h2>
          <p className="text-sm text-muted-foreground">
            Permanently remove your organization and everything in it.
          </p>
        </div>
        <div className="flex items-center gap-4 rounded-lg border border-destructive/30 bg-destructive/5 p-4">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-destructive/10 text-destructive">
            <TriangleAlert className="size-4" />
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <p className="text-sm font-medium">
              Deleting this organization will also remove its channels and posts
            </p>
            <p className="text-sm text-muted-foreground">
              Make sure you have downloaded anything you want to keep.
            </p>
          </div>
          <ConfirmDeleteOrganizationDialog name={name} slug={slug} />
        </div>
      </section>
    </>
  );
}
