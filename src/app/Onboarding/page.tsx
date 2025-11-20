import {
  AddressFields,
  BiometryFields,
  CompanyFields,
  StepFormValues,
  Stepper,
  OwnerFields,
} from "@/components/Step/Stepper"

const DEFAULT_VALUES: StepFormValues = {
  legalName: "",
  tradeName: "",
  taxIdentifier: "",
  companyEmail: "",
  companyPhone: "",
  ownerName: "",
  ownerDocument: "",
  ownerEmail: "",
  ownerPhone: "",
  zipCode: "",
  street: "",
  number: "",
  city: "",
  state: "",
  ownerDocumentFile: null,
  ownerSelfieFile: null,
  notes: "",
}

export default function OnboardingPage() {
  return (
    <section className="bg-[#0D1B2A] text-white min-h-screen pt-12">
      <div className="mx-auto max-w-7xl rounded-3xl bg-white/10 p-6 backdrop-blur-lg shadow-lg">
        <div className="mb-6 space-y-2">
          <p className="text-sm uppercase tracking-[0.3em] text-[#00C8DC]">Onboarding</p>
          <h1 className="text-3xl font-semibold text-white">Vamos configurar sua conta</h1>
          <p className="text-[#E2E5E8]">
            Preencha as etapas abaixo com as informações básicas. Você poderá revisar tudo antes de
            finalizar.
          </p>
        </div>
        <div className="rounded-2xl bg-white p-6 text-[#25313F] shadow-xl">
          <Stepper defaultValues={DEFAULT_VALUES}>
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
        </div>
      </div>
    </section>
  )
}