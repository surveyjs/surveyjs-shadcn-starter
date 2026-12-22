import { Starter } from "@/components/starter"

export default function Page() {
  return (
    <div className="mx-auto flex min-h-svh max-w-4xl flex-col gap-6 p-4 md:p-6">
      {/* The header and the form share state (Edit JSON), so <Starter /> renders both. */}
      <Starter />
      <footer className="text-xs text-muted-foreground">
        <a
          href="https://app.demos.surveyjs.io/?utm_source=shadcn-starter&utm_medium=demo&utm_campaign=shadcn"
          className="hover:underline"
        >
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
