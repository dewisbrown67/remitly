import { Suspense } from "react"
import { Outlet } from "react-router-dom"
import { Loader } from "@/components/common/Loader"

export function Layout() {
  return (
    <Suspense fallback={<Loader />}>
      <div className="min-h-screen w-full min-w-0 overflow-x-hidden bg-background">
        <Outlet />
      </div>
    </Suspense>
  )
}
