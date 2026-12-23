import { CopyButton } from "@/components/ui/copy-button";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";

type OrganizationWebsiteFieldProps = {
  slug: string;
};

export function OrganizationWebsiteField({
  slug,
}: OrganizationWebsiteFieldProps) {
  const address = `${window.location.host}/orgs/${slug}`;

  return (
    <Field>
      <FieldLabel htmlFor="organization-website">Website</FieldLabel>
      <InputGroup>
        <InputGroupAddon className="self-stretch font-normal rounded-l-[calc(var(--radius-md)-1px)] border-r border-input bg-foreground/4 py-0 pr-2.5 pl-2.5">
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput
          id="organization-website"
          value={address}
          readOnly
          className="pl-2.5!"
        />
        <InputGroupAddon
          align="inline-end"
          className="w-9 self-stretch justify-center border-l border-input p-0"
        >
          <CopyButton
            value={`${window.location.origin}/orgs/${slug}`}
            size="icon-xs"
            variant="ghost"
          />
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
}
