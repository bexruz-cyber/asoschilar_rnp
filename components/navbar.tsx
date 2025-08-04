import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Package2 } from "lucide-react"
import type { UserConfig } from "@/lib/types"

interface NavbarProps {
  users: UserConfig[]
}

export function Navbar({ users }: NavbarProps) {
  return (
    <header className="flex h-16 items-center justify-between px-4 md:px-6 border-b bg-card text-card-foreground shadow-sm">
      <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
        <Package2 className="h-6 w-6 text-primary" />
        <span className="sr-only">Business CRM</span>
        <span className="hidden sm:inline">Business CRM</span>
      </Link>
      <nav className="flex gap-2 sm:gap-4 overflow-x-auto pb-2 sm:pb-0">
        {users.map((user) => (
          <Button
            key={user.path}
            variant="ghost"
            asChild
            className="flex-shrink-0 text-text-secondary hover:text-primary hover:bg-accent"
          >
            <Link href={`/${user.path}`}>{user.name}</Link>
          </Button>
        ))}
      </nav>
    </header>
  )
}
