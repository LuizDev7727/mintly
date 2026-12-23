import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useParams } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { UnsavedChangesBar } from "@/components/unsaved-changes-bar";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { GetChannelResponse } from "@/http/channel/get-channel.http";
import type { GetChannelsResponse } from "@/http/channel/get-channels.http";
import { updateChannelHttp } from "@/http/channel/update-channel.http";
import {
  updateChannelSchema,
  type UpdateChannelFormType,
} from "@/schemas/channel/update-channel.schema";
import { ChannelAvatarField } from "./channel-avatar-field";
import { DeleteChannel } from "./delete-channel";

type ChannelSettingsFormProps = {
  id: string;
  name: string;
  description: string;
};

export function ChannelSettingsForm({
  id,
  name,
  description,
}: ChannelSettingsFormProps) {
  const { slug } = useParams({ from: "/orgs/$slug" });
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<UpdateChannelFormType>({
    resolver: zodResolver(updateChannelSchema),
    defaultValues: { name, description },
  });

  const { mutateAsync: updateChannel } = useMutation({
    mutationFn: updateChannelHttp,
    onSuccess: (_, variables) => {
      const { name, description = "" } = variables;

      queryClient.setQueryData<GetChannelsResponse>(["channels", slug], (old) => {
        if (!old) {
          return old;
        }

        return {
          ...old,
          channels: old.channels.map((channel) =>
            channel.id === id ? { ...channel, name, description } : channel,
          ),
        };
      });

      queryClient.setQueryData<GetChannelResponse>(["channel", id], (old) =>
        old ? { ...old, name, description } : old,
      );

      toast("Channel updated successfully");
    },
  });

  async function onSubmit(formBody: UpdateChannelFormType) {
    await updateChannel({
      orgSlug: slug,
      id,
      name: formBody.name,
      description: formBody.description,
    });

    reset(formBody);
  }

  function handleCancel() {
    reset({ name, description });
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-1 flex-col gap-8"
    >
      <FieldGroup className="gap-6">
        <ChannelAvatarField channelId={id} />

        <Field data-invalid={errors.name !== undefined}>
          <FieldLabel htmlFor="channel-name">Name</FieldLabel>
          <Input
            id="channel-name"
            aria-invalid={errors.name !== undefined}
            {...register("name")}
          />
          <FieldError errors={[errors.name]} />
        </Field>

        <Field data-invalid={errors.description !== undefined}>
          <FieldLabel htmlFor="channel-description">Description</FieldLabel>
          <Textarea
            id="channel-description"
            rows={4}
            aria-invalid={errors.description !== undefined}
            {...register("description")}
          />
          <FieldError errors={[errors.description]} />
        </Field>
      </FieldGroup>

      <DeleteChannel id={id} name={name} />

      <UnsavedChangesBar
        isVisible={isDirty}
        isSaving={isSubmitting}
        onCancel={handleCancel}
      />
    </form>
  );
}
