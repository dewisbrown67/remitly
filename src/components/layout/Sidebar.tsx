import { Link, useLocation } from "react-router-dom"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { LayoutDashboard, Send, History, Search } from "lucide-react"
import { Logo } from "@/components/common/Logo"
import { cn } from "@/lib/utils"

const navItems = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { to: "/dashboard/transfer", label: "Transfer", icon: Send },
  { to: "/dashboard/transactions", label: "Transactions", icon: History },
  { to: "/dashboard/track", label: "Track Transfer", icon: Search },
]

interface SidebarProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

function SidebarNav({ onItemClick }: { onItemClick?: () => void }) {
  const location = useLocation()
  return (
    <nav className="flex flex-col gap-1 p-4">
      {navItems.map(({ to, label, icon: Icon }) => (
        <Link
          key={to}
          to={to}
          onClick={onItemClick}
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
            location.pathname === to
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
          )}
        >
          <Icon className="size-4" />
          {label}
        </Link>
      ))}
    </nav>
  )
}

export function Sidebar({ open, onOpenChange }: SidebarProps) {
  return (
    <>
      <aside className="hidden w-64 shrink-0 border-r bg-background lg:block">
        <div className="sticky top-14 h-[calc(100vh-3.5rem)]">
          <SidebarNav />
        </div>
      </aside>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent side="left" className="w-64 p-0 lg:hidden">
          <SheetHeader className="border-b p-4">
            <SheetTitle className="flex items-center">
              <Logo variant="default" type="full" size={32} />
            </SheetTitle>
          </SheetHeader>
          <SidebarNav onItemClick={() => onOpenChange?.(false)} />
        </SheetContent>
      </Sheet>
    </>
  )
}
