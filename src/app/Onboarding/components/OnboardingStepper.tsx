"use client"

import { StepFormValues, Stepper } from "./Stepper"
import {
  AddressFields,
  BiometryFields,
  CompanyFields,
  OwnerFields,
} from "./OnboardingFields"

type OnboardingStepperProps = {
  defaultValues: StepFormValues
}

export function OnboardingStepper({ defaultValues }: OnboardingStepperProps) {
  const handleSubmit = async (data: StepFormValues, stepId: string) => {
    const payload = {
      stepId,
      data: {
        ...data,
        ownerDocumentFile: data.ownerDocumentFile?.name ?? null,
        ownerSelfieFile: data.ownerSelfieFile?.name ?? null,
      },
    }

    await fetch("/api/onboarding/step", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).catch((error) => console.error("Falha ao enviar step", error))
  }

  return (
    <Stepper defaultValues={defaultValues} onSubmit={handleSubmit}>
      <Stepper.Step
        id="company"
        title="Informações da empresa"
        description="Dados essenciais da pessoa jurídica."
      >
        <CompanyFields />
      </Stepper.Step>

      <Stepper.Step
        id="owner"
        title="Representante legal"
        description="Quem responde pela empresa."
      >
        <OwnerFields />
      </Stepper.Step>

      <Stepper.Step
        id="address"
        title="Endereço"
        description="Onde a empresa está localizada."
      >
        <AddressFields />
      </Stepper.Step>

      <Stepper.Step
        id="biometry"
        title="Biometria"
        description="Arquivos básicos para validação."
      >
        <BiometryFields />
      </Stepper.Step>
    </Stepper>
  )
}

