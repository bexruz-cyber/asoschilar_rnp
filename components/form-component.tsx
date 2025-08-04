"use client"

import { useForm, type SubmitHandler, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { InputField } from "@/components/input-field"
import { DatePicker } from "@/components/date-picker"
import { showNotification } from "@/components/notification"
import type { FormData } from "@/lib/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface FormComponentProps {
  fields: { name: string; label: string }[]
  formTitle: string
}

// Dynamic schema generation based on fields
const createSchema = (fieldNames: string[]) => {
  const schemaFields: { [key: string]: z.ZodNumber } = {}
  fieldNames.forEach((name) => {
    schemaFields[name] = z.coerce
      .number()
      .min(0, { message: "Must be a non-negative number" })
      .int({ message: "Must be an integer" })
      .default(0) // Default to 0 if empty or invalid
  })
  return z.object({
    ...schemaFields,
    submissionDate: z.date({
      required_error: "A submission date is required.",
    }),
  })
}

export function FormComponent({ fields, formTitle }: FormComponentProps) {
  const formSchema = createSchema(fields.map((f) => f.name))

  const {
    handleSubmit,
    control,
    register,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      submissionDate: new Date(),
      ...fields.reduce((acc, field) => ({ ...acc, [field.name]: 0 }), {}),
    },
  })

  const onSubmit: SubmitHandler<FormData> = (data) => {
    try {
      console.log("Form data submitted:", data)
      // Simulate API call
      setTimeout(() => {
        showNotification("success", "Form Submitted!", `Data for ${formTitle} saved successfully.`)
        reset({
          submissionDate: new Date(),
          ...fields.reduce((acc, field) => ({ ...acc, [field.name]: 0 }), {}),
        }) // Reset form after successful submission
      }, 500)
    } catch (error) {
      console.error("Submission error:", error)
      showNotification("error", "Submission Failed", "There was an error submitting your form. Please try again.")
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto shadow-lg">
      <CardHeader>
        <CardTitle>{formTitle}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {fields.map((field) => (
            <InputField
              key={field.name}
              label={field.label}
              name={field.name}
              {...register(field.name, { valueAsNumber: true })}
              error={errors[field.name]?.message}
            />
          ))}
          <Controller
            control={control}
            name="submissionDate"
            render={({ field }) => (
              <DatePicker label="Submission Date" id="submissionDate" value={field.value} onChange={field.onChange} />
            )}
          />
          {errors.submissionDate && <p className="text-sm text-destructive">{errors.submissionDate.message}</p>}
          <Button type="submit" className="w-full shadow-md">
            Submit
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
