import { PageLayout } from "@/components/page-layout"
import { TabsComponent } from "@/components/tabs-component"
import type { TabConfig } from "@/lib/types"

interface UserPageProps {
  params: { user: string }
}

const getTabConfig = (): TabConfig[] => {
  // Define common fields for Club, Consulting, Agentlik, Franshiza
  const commonClubFields = [
    { name: "ishlandi", label: "Ishlandi" },
    { name: "boglanildi", label: "Bog'lanildi" },
    { name: "uchrashuvBelgilandi", label: "Uchrashuv belgilandi" },
    { name: "uchrashuvgaKeldi", label: "Uchrashuvga keldi" },
    { name: "sotuv", label: "Sotuv" },
    { name: "miqdor", label: "Miqdor" },
  ]

  // Define fields for Nonushta va Dacha
  const nonushtaDachaFields = [
    { name: "yangiLidlar", label: "Yangi lidlar" },
    { name: "ishlandi", label: "Ishlandi" },
    { name: "boglanildi", label: "Bog'lanildi" },
    { name: "dachaSotuv", label: "Dacha Sotuv" },
    { name: "nonushtaSotuv", label: "Nonushta Sotuv" },
  ]

  return [
    {
      id: "nonushta-va-dacha",
      title: "Nonushta va Dacha",
      fields: nonushtaDachaFields,
    },
    {
      id: "club",
      title: "Club",
      fields: commonClubFields,
    },
    {
      id: "consulting",
      title: "Consulting",
      fields: commonClubFields,
    },
    {
      id: "agentlik",
      title: "Agentlik",
      fields: commonClubFields,
    },
    {
      id: "franshiza",
      title: "Franshiza",
      fields: commonClubFields,
    },
  ]
}

export default function UserPage({ params }: UserPageProps) {
  const userName = params.user.charAt(0).toUpperCase() + params.user.slice(1) // Capitalize first letter
  const tabs = getTabConfig()

  return (
    <PageLayout title={userName}>
      <TabsComponent tabs={tabs} defaultTab={tabs[0].id} />
    </PageLayout>
  )
}
