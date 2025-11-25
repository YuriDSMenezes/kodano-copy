"use client"

import * as React from "react"
import { Controller, useFormContext } from "react-hook-form"

import { Input } from "@/components/ui/input"
import { StepFormValues } from "./Stepper"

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

