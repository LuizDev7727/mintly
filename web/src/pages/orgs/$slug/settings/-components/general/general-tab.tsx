import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { updateOrganizationHttp } from "@/http/organization/update-organization.http";
import {
  updateOrganizationSchema,
  type UpdateOrganizationFormType,
} from "@/schemas/organization/update-organization.schema";
import { UnsavedChangesBar } from "@/components/unsaved-changes-bar";
import { uploadFile } from "@/utils/upload-file";
import { DeleteOrganization } from "./delete-organization";
import { OrganizationLogoField } from "./organization-logo-field";
import { OrganizationSlugField } from "./organization-slug-field";
import { OrganizationWebsiteField } from "./organization-website-field";

type GeneralTabProps = {
  name: string;
  slug: string;
  logoUrl: string | null;
};

export function GeneralTab({ name, slug, logoUrl }: GeneralTabProps) {
  const queryClient = useQueryClient();

  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreviewUrl, setLogoPreviewUrl] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<UpdateOrganizationFormType>({
    resolver: zodResolver(updateOrganizationSchema),
    defaultValues: { name },
  });

  useEffect(() => {
    if (!logoFile) {
      setLogoPreviewUrl(null);
      return;
    }

    const url = URL.createObjectURL(logoFile);
    setLogoPreviewUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [logoFile]);

  const { mutateAsync: updateOrganization } = useMutation({
    mutationFn: updateOrganizationHttp,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["active-organization"] });
      toast("Organization updated successfully");
    },
  });

  const hasUnsavedChanges = isDirty || logoFile !== null;

  async function onSubmit(formBody: UpdateOrganizationFormType) {
    const avatarKey = logoFile
      ? (
          await uploadFile({
            file: logoFile,
            signal: new AbortController().signal,
            onProgress: () => undefined,
          })
        ).key
      : undefined;

    await updateOrganization({ slug, name: formBody.name, avatarKey });

    reset({ name: formBody.name });
    setLogoFile(null);
  }

  function handleCancel() {
    reset({ name });
    setLogoFile(null);
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-1 flex-col gap-8"
    >
      <FieldGroup className="gap-6">
        <OrganizationLogoField
          name={name}
          logoUrl={logoUrl}
          previewUrl={logoPreviewUrl}
          onFileChange={setLogoFile}
        />

        <Field data-invalid={errors.name !== undefined}>
          <FieldLabel htmlFor="organization-name">Name</FieldLabel>
          <Input
            id="organization-name"
            aria-invalid={errors.name !== undefined}
            {...register("name")}
          />
          <FieldError errors={[errors.name]} />
        </Field>

        <OrganizationSlugField slug={slug} />
        <OrganizationWebsiteField slug={slug} />
      </FieldGroup>

      <DeleteOrganization name={name} slug={slug} />

      <UnsavedChangesBar
        isVisible={hasUnsavedChanges}
        isSaving={isSubmitting}
        onCancel={handleCancel}
      />
    </form>
  );
}
