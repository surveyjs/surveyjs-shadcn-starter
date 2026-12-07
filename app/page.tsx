import { InstallCommand } from "@/components/install-command"
import { Starter } from "@/components/starter"
import { ThemeToggle } from "@/components/theme-toggle"
import { buttonVariants } from "@/components/ui/button"

// lucide-react 1.x ships no brand icons, so the GitHub mark is inlined.
function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  )
}

export default function Page() {
  return (
    <div className="mx-auto flex min-h-svh max-w-4xl flex-col gap-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center gap-2">
        <span className="mr-auto font-medium">surveyjs-shadcn-starter</span>
        {/* Full width on its own row on phones, inline beside the buttons from sm up. */}
        <InstallCommand className="order-last w-full sm:order-none sm:w-auto sm:max-w-xl" />
        <a
          href="https://github.com/surveyjs/surveyjs-shadcn-starter"
          className={buttonVariants({ variant: "ghost", size: "icon" })}
          aria-label="GitHub repository"
        >
          <GitHubIcon />
        </a>
        <ThemeToggle />
      </header>
      <main className="flex-1">
        <Starter />
      </main>
      <footer className="text-xs text-muted-foreground">
        <a href="https://app.demos.surveyjs.io" className="hover:underline">
          More SurveyJS examples
        </a>
        {" · "}
        <a
          href="https://github.com/surveyjs/surveyjs-shadcn-starter"
          className="hover:underline"
        >
          Source
        </a>
      </footer>
    </div>
  )
}
