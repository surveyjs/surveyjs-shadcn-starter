"use client"

import { useCallback, useState } from "react"
import type { SurveyModel } from "survey-core"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { EditJsonPanel } from "@/components/edit-json-panel"
import { SurveyForm } from "@/components/survey-form"
import shipped from "@/survey.json"

// Answers for "Prefill demo data", keyed by question name. Billing differs from
// shipping, so filling the Payment page shows the conditional billing address.
const demoData = {
  items: [
    { product: "hoodie", quantity: 1 },
    { product: "tee", quantity: 2 },
  ],
  email: "jordan.avery@example.com",
  phone: "+1 (415) 555-0142",
  fullName: "Jordan Avery",
  address1: "742 Evergreen Terrace",
  address2: "Apt 4B",
  city: "San Francisco",
  state: "CA",
  zip: "94105",
  shippingMethod: "express",
  billingSameAsShipping: false,
  billingFullName: "Avery Holdings LLC",
  billingAddress1: "1 Market Street",
  billingAddress2: "Suite 300",
  billingCity: "San Francisco",
  billingState: "CA",
  billingZip: "94105",
  paymentMethod: "card",
  cardNumber: "4242 4242 4242 4242",
  cardExpiry: "08/28",
  cardCvc: "123",
  orderNotes: "Please leave the package with the concierge.",
  acceptTerms: true,
}

type Completed = { data: Record<string, unknown>; survey: SurveyModel }

export function Starter() {
  const [definition, setDefinition] = useState<object>(shipped)
  const [completed, setCompleted] = useState<Completed | null>(null)
  const handleComplete = useCallback(
    (data: Record<string, unknown>, survey: SurveyModel) =>
      setCompleted({ data, survey }),
    []
  )

  function startOver() {
    completed?.survey.clear() // clears the answers and returns to the first page
    setCompleted(null)
  }

  function apply(next: object) {
    setDefinition(next)
    setCompleted(null) // a new definition is a new survey
  }

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardContent className="flex flex-col gap-6">
          <SurveyForm
            definition={definition}
            onComplete={handleComplete}
            prefillData={demoData}
          />
          {completed && (
            <section
              aria-label="Response"
              className="flex flex-col gap-3 border-t pt-6"
            >
              <h2 className="font-heading text-base font-medium">Response</h2>
              <pre className="max-h-96 overflow-auto rounded-lg bg-muted p-4 font-mono text-xs">
                <code>{JSON.stringify(completed.data, null, 2)}</code>
              </pre>
              <p className="text-sm text-muted-foreground">
                Your API call goes in <code>handleComplete()</code> in{" "}
                <code>components/survey-form.tsx</code>.
              </p>
              <Button className="self-start" onClick={startOver}>
                Start over
              </Button>
            </section>
          )}
        </CardContent>
      </Card>
      <EditJsonPanel shipped={shipped} onApply={apply} />
    </div>
  )
}
