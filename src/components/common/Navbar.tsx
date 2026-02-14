import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <nav className="container flex h-14 items-center justify-between">
        <Link to="/" className="font-semibold text-foreground">
          Transfer
        </Link>
        <div className="flex items-center gap-2">
          <Button variant="ghost" asChild>
            <Link to="/dashboard">Dashboard</Link>
          </Button>
          <Button asChild>
            <Link to="/dashboard">Sign In</Link>
          </Button>
        </div>
      </nav>
    </header>
  )
}
