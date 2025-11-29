"use client"

import * as React from "react"
import { DefaultValues, FormProvider, useForm } from "react-hook-form"

import { Button } from "@/components/ui/button"

type StepElement = React.ReactElement<StepProps>

export type StepFormValues = {
  legalName: string
  tradeName: string
  taxIdentifier: string
  companyEmail: string
  companyPhone: string
  ownerName: string
  ownerDocument: string
  ownerEmail: string
  ownerPhone: string
  zipCode: string
  street: string
  number: string
  city: string
  state: string
  ownerDocumentFile: File | null
  ownerSelfieFile: File | null
  notes: string
}

type StepperProps<TFormValues extends Record<string, unknown>> = {
  defaultValues: TFormValues
  children: React.ReactNode
  onSubmit?: (data: TFormValues, stepId: string) => Promise<void> | void
}

function StepperBase<TFormValues extends Record<string, unknown>>({
  defaultValues,
  children,
  onSubmit,
}: StepperProps<TFormValues>) {
  const methods = useForm<TFormValues>({
    defaultValues: defaultValues as DefaultValues<TFormValues>,
    mode: "onBlur",
  })

  const steps = React.Children.toArray(children).filter(React.isValidElement) as StepElement[]
  const [currentStepIndex, setCurrentStepIndex] = React.useState(0)
  const [isPending, startTransition] = React.useTransition()

  const currentStep = steps[currentStepIndex]
  const isLastStep = currentStepIndex === steps.length - 1

  const handlePrimaryAction = methods.handleSubmit(async (data) => {
    startTransition(async () => {
      if (onSubmit) {
        await onSubmit(data, currentStep.props.id)
      }

      if (!isLastStep) {
        setCurrentStepIndex((idx) => Math.min(idx + 1, steps.length - 1))
      }
    })
  })

  const handlePrevious = () => {
    setCurrentStepIndex((idx) => Math.max(idx - 1, 0))
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={handlePrimaryAction} className="space-y-8">
        <StepIndicator steps={steps} currentIndex={currentStepIndex} />
        <div className="relative min-h-[320px]">
          <article key={currentStep.props.id} className="transition-opacity duration-300">
            <header className="mb-6">
              <p className="text-sm font-medium text-[#245E60]">{currentStep.props.title}</p>
              {currentStep.props.description ? (
                <p className="text-sm text-[#415A77]">{currentStep.props.description}</p>
              ) : null}
            </header>
            <div className="space-y-4">{currentStep.props.children}</div>
          </article>
        </div>

        <footer className="flex items-center justify-between border-t border-[#E2E5E8] pt-6">
          <Button
            type="button"
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStepIndex === 0 || isPending}
            className="border-[#415A77] text-[#25313F]"
          >
            Voltar
          </Button>
          <Button
            type="submit"
            disabled={isPending}
            className="bg-[#00C8DC] text-[#0D1B2A] hover:bg-[#00aec0]"
          >
            {isLastStep ? "Concluir" : "Próxima etapa"}
          </Button>
        </footer>
      </form>
    </FormProvider>
  )
}

type StepProps = {
  id: string
  title: string
  description?: string
  children: React.ReactNode
}

function Step(_: StepProps) {
  return <>{_.children}</>
}

export const Stepper = Object.assign(StepperBase, {
  Step,
})

function StepIndicator({
  steps,
  currentIndex,
}: {
  steps: StepElement[]
  currentIndex: number
}) {
  return (
    <ol className="flex flex-wrap justify-between gap-4 rounded-2xl bg-[#F5F7F8] px-4 py-3">
      {steps.map((step, index) => {
        const isActive = index === currentIndex
        const isCompleted = index < currentIndex
        return (
          <li
            key={step.props.id}
            className={`flex items-center gap-3 text-sm ${
              isActive ? "text-[#00303B]" : "text-[#415A77]"
            }`}
          >
            <span
              className={`flex size-7 items-center justify-center rounded-full border text-xs font-semibold ${
                isActive
                  ? "border-[#00C8DC] bg-[#00C8DC] text-[#0D1B2A]"
                  : isCompleted
                    ? "border-[#245E60] bg-[#245E60] text-white"
                    : "border-[#E2E5E8] bg-white"
              }`}
            >
              {index + 1}
            </span>
            <div>
              <p className="font-medium">{step.props.title}</p>
              {step.props.description ? (
                <p className="text-xs text-[#415A77]">{step.props.description}</p>
              ) : null}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

