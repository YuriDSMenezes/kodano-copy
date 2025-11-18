export type OnboardingFormValues = {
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