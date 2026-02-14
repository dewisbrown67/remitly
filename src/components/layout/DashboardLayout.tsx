import { useState } from "react"
import { Outlet } from "react-router-dom"
import { Topbar } from "./Topbar"
import { Sidebar } from "./Sidebar"
import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"

export function DashboardLayoutWrapper() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen flex-col">
      <Topbar
        mobileMenuTrigger={
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="size-5" />
            <span className="sr-only">Open menu</span>
          </Button>
        }
      />
      <div className="flex flex-1">
        <Sidebar open={sidebarOpen} onOpenChange={setSidebarOpen} />
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
