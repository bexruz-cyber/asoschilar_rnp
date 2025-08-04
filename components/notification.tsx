"use client"

import type React from "react"

import { useToast } from "@/hooks/use-toast"
import { ToastAction } from "@/components/ui/toast"

type NotificationType = "success" | "error" | "info" | "warning"

export function showNotification(type: NotificationType, title: string, description?: string) {
  const { toast } = useToast()

  let variant: "default" | "destructive" = "default"
  let action: React.ReactElement | undefined = undefined

  switch (type) {
    case "success":
      variant = "default"
      break
    case "error":
      variant = "destructive"
      action = (
        <ToastAction altText="Try again" onClick={() => window.location.reload()}>
          Try again
        </ToastAction>
      )
      break
    case "info":
      variant = "default"
      break
    case "warning":
      variant = "destructive" // Using destructive for warning for visual emphasis
      break
    default:
      variant = "default"
  }

  toast({
    title: title,
    description: description,
    variant: variant,
    action: action,
  })
}
