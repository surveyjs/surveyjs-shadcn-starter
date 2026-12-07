"use client"

import { useEffect, useMemo } from "react"
import { Model, type Question, type SurveyModel } from "survey-core"
import { Survey } from "survey-react-ui"
import "survey-core/survey-core.css"
import "survey-core/themes/adapters/shadcn-base-nova.css" // ← the one line to change for another shadcn style

// Built in the SurveyJS form builder — https://surveyjs.io/create-free-survey — edit the file or replace it.
import survey from "@/survey.json"

export function SurveyForm({
  definition = survey,
  onComplete,
  prefillData,
}: {
  definition?: object
  /** Called with the response once the respondent completes the form. `survey.clear()` starts it over. */
  onComplete?: (data: Record<string, unknown>, survey: SurveyModel) => void
  /** Adds a "Prefill demo data" button that fills the current page. Pass a stable object. */
  prefillData?: Record<string, unknown>
}) {
  // Rebuilt only when the definition changes; onComplete is attached below, so an
  // inline callback from the parent does not wipe the answers typed so far.
  const model = useMemo(() => {
    const m = new Model(definition)
    m.applyTheme({ isPanelless: true })
    return m
  }, [definition])

  // The completion handler: the one place a finished response leaves the form.
  useEffect(() => {
    const handleComplete = (sender: SurveyModel) => {
      const data = sender.data
      console.log("Survey response:", data)

      // ▼ Your API call goes here: POST the response to your own backend.
      //   See https://surveyjs.io/backend-integration
      // fetch("/api/responses", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(data),
      // })
      // To show "Saving… / Saved / Error" in the form, take the handler's second
      // argument and call options.showSaveInProgress(), showSaveSuccess(), showSaveError().

      onComplete?.(data, sender)
    }
    model.onComplete.add(handleComplete)
    return () => model.onComplete.remove(handleComplete)
  }, [model, onComplete])

  useEffect(() => {
    if (!prefillData) return
    const id = "sv-prefill-demo"
    model.addNavigationItem({
      id,
      title: "Prefill demo data",
      // Only the current page's questions, so the visitor still steps through the form.
      action: () => {
        const onThisPage = new Set(
          model.currentPage.questions.map((q: Question) => q.getValueName())
        )
        model.mergeData(
          Object.fromEntries(
            Object.entries(prefillData).filter(([name]) => onThisPage.has(name))
          )
        )
      },
    })
    return () => {
      model.navigationBar.removeActionById(id)
    }
  }, [model, prefillData])

  return <Survey model={model} />
}
