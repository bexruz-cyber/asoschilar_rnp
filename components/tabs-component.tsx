"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FormComponent } from "@/components/form-component"
import type { TabConfig } from "@/lib/types"

interface TabsComponentProps {
  tabs: TabConfig[]
  defaultTab: string
}

export function TabsComponent({ tabs, defaultTab }: TabsComponentProps) {
  return (
    <Tabs defaultValue={defaultTab} className="w-full max-w-4xl">
      <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-5 h-auto flex-wrap bg-muted text-muted-foreground">
        {tabs.map((tab) => (
          <TabsTrigger
            key={tab.id}
            value={tab.id}
            className="text-wrap py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm"
          >
            {tab.title}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map((tab) => (
        <TabsContent key={tab.id} value={tab.id} className="mt-4">
          <FormComponent fields={tab.fields} formTitle={tab.title} />
        </TabsContent>
      ))}
    </Tabs>
  )
}
