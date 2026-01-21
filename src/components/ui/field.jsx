import * as React from "react"

export function FieldGroup({ children }) {
  return <div className="flex flex-col gap-4">{children}</div>
}

export function Field({ children, ...props }) {
  return (
    <div className="flex flex-col gap-1" {...props}>
      {children}
    </div>
  )
}

export function FieldLabel({ children, ...props }) {
  return (
    <label className="text-sm font-medium" {...props}>
      {children}
    </label>
  )
}

export function FieldDescription({ children }) {
  return (
    <p className="text-xs text-muted-foreground">{children}</p>
  )
}

export function FieldError({ errors }) {
  if (!errors?.length) return null
  return (
    <p className="text-xs text-red-500">
      {errors[0]?.message}
    </p>
  )
}
