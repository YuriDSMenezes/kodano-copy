"use client"

import * as React from "react"
import { Controller, FormProvider, useForm, useFormContext } from "react-hook-form"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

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

type StepperProps = {
  defaultValues: StepFormValues
  children: React.ReactNode
}

function StepperBase({ defaultValues, children }: StepperProps) {
  const methods = useForm<StepFormValues>({
    defaultValues,
    mode: "onBlur",
  })

  const steps = React.Children.toArray(children).filter(React.isValidElement) as StepElement[]
  const [currentStepIndex, setCurrentStepIndex] = React.useState(0)
  const [isPending, startTransition] = React.useTransition()

  const currentStep = steps[currentStepIndex]
  const isLastStep = currentStepIndex === steps.length - 1

  const handlePrimaryAction = methods.handleSubmit((data) => {
    const payload = {
      stepId: currentStep.props.id,
      data: {
        ...data,
        ownerDocumentFile: data.ownerDocumentFile?.name ?? null,
        ownerSelfieFile: data.ownerSelfieFile?.name ?? null,
      },
    }
  
    void fetch("/api/onboarding/step", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).catch((error) => console.error("Falha ao enviar step", error))
  
    if (isLastStep) {
    } else {
      setCurrentStepIndex((idx) => Math.min(idx + 1, steps.length - 1))
    }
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

const fieldInput =
  "mt-1 w-full rounded-xl border border-[#E2E5E8] bg-white p-3 text-sm text-[#0D1B2A] placeholder:text-[#A0A7B1] focus:border-[#00C8DC] focus:outline-none focus:ring-2 focus:ring-[#00C8DC]/40"

export function CompanyFields() {
  const {
    register,
    formState: { errors },
  } = useFormContext<StepFormValues>()

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Field label="Razão social" error={errors.legalName?.message}>
        <Input
          {...register("legalName", { required: "Informe a razão social" })}
          placeholder="Acme Pagamentos S.A."
          className={fieldInput}
        />
      </Field>
      <Field label="Nome fantasia" error={errors.tradeName?.message}>
        <Input
          {...register("tradeName", { required: "Informe o nome fantasia" })}
          placeholder="Acme"
          className={fieldInput}
        />
      </Field>
      <Field label="CNPJ" error={errors.taxIdentifier?.message}>
        <Input
          {...register("taxIdentifier", { required: "Informe o CNPJ" })}
          placeholder="12.345.678/0001-90"
          className={fieldInput}
        />
      </Field>
      <Field label="E-mail comercial" error={errors.companyEmail?.message}>
        <Input
          type="email"
          {...register("companyEmail", { required: "Informe o e-mail comercial" })}
          placeholder="contato@acme.com"
          className={fieldInput}
        />
      </Field>
      <Field label="Telefone" error={errors.companyPhone?.message}>
        <Input
          type="tel"
          {...register("companyPhone", { required: "Informe o telefone" })}
          placeholder="(11) 99999-9999"
          className={fieldInput}
        />
      </Field>
      <Field label="Observações" error={errors.notes?.message}>
        <textarea
          {...register("notes")}
          placeholder="Detalhes adicionais."
          className={`${fieldInput} min-h-[108px] resize-none`}
        />
      </Field>
    </div>
  )
}

export function OwnerFields() {
  const {
    register,
    formState: { errors },
  } = useFormContext<StepFormValues>()

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Field label="Nome completo" error={errors.ownerName?.message}>
        <Input
          {...register("ownerName", { required: "Informe o nome completo" })}
          placeholder="Fulano de Tal"
          className={fieldInput}
        />
      </Field>
      <Field label="CPF" error={errors.ownerDocument?.message}>
        <Input
          {...register("ownerDocument", { required: "Informe o CPF" })}
          placeholder="123.456.789-00"
          className={fieldInput}
        />
      </Field>
      <Field label="E-mail" error={errors.ownerEmail?.message}>
        <Input
          type="email"
          {...register("ownerEmail", { required: "Informe o e-mail" })}
          placeholder="fulano@email.com"
          className={fieldInput}
        />
      </Field>
      <Field label="Telefone" error={errors.ownerPhone?.message}>
        <Input
          type="tel"
          {...register("ownerPhone", { required: "Informe o telefone" })}
          placeholder="(11) 91234-5678"
          className={fieldInput}
        />
      </Field>
    </div>
  )
}

export function AddressFields() {
  const {
    register,
    formState: { errors },
  } = useFormContext<StepFormValues>()

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Field label="CEP" error={errors.zipCode?.message}>
        <Input
          {...register("zipCode", { required: "Informe o CEP" })}
          placeholder="01001-000"
          className={fieldInput}
        />
      </Field>
      <Field label="Rua" error={errors.street?.message}>
        <Input
          {...register("street", { required: "Informe a rua" })}
          placeholder="Av. Paulista"
          className={fieldInput}
        />
      </Field>
      <Field label="Número" error={errors.number?.message}>
        <Input
          {...register("number", { required: "Informe o número" })}
          placeholder="1000"
          className={fieldInput}
        />
      </Field>
      <Field label="Cidade" error={errors.city?.message}>
        <Input
          {...register("city", { required: "Informe a cidade" })}
          placeholder="São Paulo"
          className={fieldInput}
        />
      </Field>
      <Field label="Estado" error={errors.state?.message}>
        <Input
          {...register("state", { required: "Informe o estado" })}
          placeholder="SP"
          className={fieldInput}
        />
      </Field>
    </div>
  )
}

export function BiometryFields() {
  const { control } = useFormContext<StepFormValues>()

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Field label="Documento oficial (PDF ou imagem)">
        <Controller
          control={control}
          name="ownerDocumentFile"
          render={({ field: { onChange } }) => (
            <input
              type="file"
              accept="image/*,application/pdf"
              className={`${fieldInput} file:mr-4 file:rounded-lg file:border-0 file:bg-[#00C8DC]/10 file:px-4 file:py-2 file:text-sm file:font-medium file:text-[#00303B]`}
              onChange={(event) => onChange(event.target.files?.[0] ?? null)}
            />
          )}
        />
      </Field>
      <Field label="Selfie do representante">
        <Controller
          control={control}
          name="ownerSelfieFile"
          render={({ field: { onChange } }) => (
            <input
              type="file"
              accept="image/*"
              className={`${fieldInput} file:mr-4 file:rounded-lg file:border-0 file:bg-[#245E60]/10 file:px-4 file:py-2 file:text-sm file:font-medium file:text-[#00303B]`}
              onChange={(event) => onChange(event.target.files?.[0] ?? null)}
            />
          )}
        />
      </Field>
    </div>
  )
}

type FieldProps = {
  label: string
  error?: string
  children: React.ReactNode
}

export function Field({ label, error, children }: FieldProps) {
  return (
    <label className="text-sm font-medium text-[#25313F]">
      <span>{label}</span>
      <div className="mt-1">{children}</div>
      {error ? <p className="mt-1 text-xs text-red-500">{error}</p> : null}
    </label>
  )
}
