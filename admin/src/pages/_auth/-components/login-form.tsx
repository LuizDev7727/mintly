import {
  Field,
  FieldGroup,
} from "@/components/ui/field"
import { AuthenticateWithGoogleButton } from "./authenticate-with-google-button"

export function LoginForm() {
  return (
    <form className={"flex flex-col gap-6"}>
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Login to your account</h1>
          <p className="text-sm text-balance text-muted-foreground">
            Enter your email below to login to your account
          </p>
        </div>
        <Field>
          <AuthenticateWithGoogleButton/>
        </Field>
      </FieldGroup>
    </form>
  )
}
