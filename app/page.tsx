import { Navbar } from "@/components/navbar"
import type { UserConfig } from "@/lib/types"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const users: UserConfig[] = [
  { name: "Umidjon", path: "umidjon" },
  { name: "Abduqodir", path: "abduqodir" },
  { name: "Ali", path: "ali" },
  { name: "Abdulloh", path: "abdulloh" },
  { name: "Ikromjon", path: "ikromjon" },
]

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navbar users={users} />
      <main className="flex-1 flex flex-col items-center justify-center p-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to the Business CRM</h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8">
          Select a user to view their dashboard and manage their business activities.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-3xl">
          {users.map((user) => (
            <Card key={user.path} className="shadow-lg hover:shadow-xl transition-shadow duration-200">
              <CardContent className="p-0">
                <Button
                  asChild
                  variant="default"
                  className="h-auto py-6 text-lg w-full bg-primary text-primary-foreground hover:bg-primary-dark shadow-md"
                >
                  <Link href={`/${user.path}`} className="flex items-center justify-center">
                    {user.name}'s Dashboard
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
