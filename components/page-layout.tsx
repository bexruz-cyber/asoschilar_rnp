import type React from "react"

interface PageLayoutProps {
  title: string
  children: React.ReactNode
}

export function PageLayout({ title, children }: PageLayoutProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 md:p-6 lg:p-8 bg-background text-foreground">
      <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center">{title} Dashboard</h1>
      {children}
    </div>
  )
}
