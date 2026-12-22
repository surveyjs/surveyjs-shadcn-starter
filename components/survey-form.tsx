"use client"

import { useEffect, useMemo } from "react"
import { Model, setupThemeAdapter, type SurveyModel } from "survey-core"
import { Survey } from "survey-react-ui"
import "survey-core/survey-core.css"
import "survey-core/themes/adapters/shadcn-base-nova.css" // ← the one line to change for another shadcn style

// Built in the SurveyJS form builder — https://surveyjs.io/create-free-survey — edit the file or replace it.
import survey from "./checkout-survey.json"

// Once, before any Model is created: sets the survey defaults the shadcn adapter
// stylesheet is laid out for (descriptions under the input, errors below it).
setupThemeAdapter("shadcn")

/** Answers removed from the response before it leaves the form (see handleComplete). */
const CARD_FIELDS = new Set(["cardNumber", "cardExpiry", "cardCvc"])

export function SurveyForm({
  definition = survey,
  onComplete,
  onModelCreated,
}: {
  definition?: object
  /** Called with the response once the respondent completes the form. `survey.clear()` starts it over. */
  onComplete?: (data: Record<string, unknown>, survey: SurveyModel) => void
  /** Customize the survey model (add events, navigation items…). Pass a stable function. */
  onModelCreated?: (survey: SurveyModel) => void | (() => void)
}) {
  // Rebuilt only when the definition changes; onComplete is attached below, so an
  // inline callback from the parent does not wipe the answers typed so far.
  const model = useMemo(() => {
    const m = new Model(definition)
    // No applyTheme(): the shadcn adapter stylesheet is panelless already
    // (--sjs2-is-panelless: true): questions sit on the card's own surface and only
    // real panels keep the <Card> outline. survey-core's own panelless defaults
    // (applyTheme({ isPanelless: true, cssVariables: {} })) would override the
    // adapter's spacing inline, e.g. the gap above error messages.
    // Next is the primary action on every page, as Complete already is (shadcn's
    // default button); Previous keeps the bar's bordered style (shadcn's outline).
    m.navigationBar.getActionById("sv-nav-next").appearance = {
      mode: "primary",
    }
    return m
  }, [definition])

  // The completion handler: the one place a finished response leaves the form.
  useEffect(() => {
    const handleComplete = (sender: SurveyModel) => {
      // The card fields are there to demo masked inputs. Real card data belongs in your
      // payment provider's hosted fields and must never reach your server, so drop it here.
      const data = Object.fromEntries(
        Object.entries(sender.data).filter(([name]) => !CARD_FIELDS.has(name))
      )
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

  // Runs once per model (again after the definition changes); may return a cleanup.
  useEffect(() => onModelCreated?.(model), [model, onModelCreated])

  return <Survey model={model} />
}
