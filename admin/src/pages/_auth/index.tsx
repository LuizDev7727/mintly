import { createFileRoute } from '@tanstack/react-router'
import { GalleryVerticalEnd } from 'lucide-react'
import { LoginForm } from './-components/login-form'

export const Route = createFileRoute('/_auth/')({
  component: AuthPage,
})

function AuthPage() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <a href="#" className="flex items-center gap-2 font-medium">
            <div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <GalleryVerticalEnd className="size-4" />
            </div>
            Mintly Inc.
          </a>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            <LoginForm />
          </div>
        </div>
      </div>
      <div className="hidden p-3 lg:block">
        <div className="relative h-full overflow-hidden rounded-2xl bg-primary text-primary-foreground">
          <div
            aria-hidden
            className="absolute inset-0 opacity-25 [background-image:radial-gradient(currentColor_1.5px,transparent_1.5px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_85%)]"
          />
          <div className="relative flex h-full flex-col justify-end gap-4 p-12">
            <p className="max-w-md text-4xl leading-tight font-semibold tracking-tight text-balance">
              One long video. A week of clips.
            </p>
            <p className="max-w-md text-base text-pretty opacity-70">
              Keep an eye on every channel, project and pipeline that turns
              long videos into posts people actually watch.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
