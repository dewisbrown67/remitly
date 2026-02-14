import { Suspense } from "react"
import { Outlet } from "react-router-dom"
import { Loader } from "@/components/common/Loader"

export function Layout() {
  return (
    <Suspense fallback={<Loader />}>
      <div className="min-h-screen bg-background">
        <Outlet />
      </div>
    </Suspense>
  )
}
