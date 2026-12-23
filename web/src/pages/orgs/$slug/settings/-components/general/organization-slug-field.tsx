import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";

type OrganizationSlugFieldProps = {
  slug: string;
};

export function OrganizationSlugField({ slug }: OrganizationSlugFieldProps) {
  return (
    <Field>
      <FieldLabel htmlFor="organization-slug">Slug</FieldLabel>
      <InputGroup>
        <InputGroupAddon className="self-stretch font-normal rounded-l-[calc(var(--radius-md)-1px)] border-r border-input bg-foreground/4 py-0 pr-2.5 pl-2.5">
          <InputGroupText>{window.location.host}/orgs/</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput
          id="organization-slug"
          value={slug}
          readOnly
          className="pl-2.5!"
        />
      </InputGroup>
      <FieldDescription className="text-xs">
        Generated from the name. It is the address of your organization.
      </FieldDescription>
    </Field>
  );
}
