import { Routes, Route, Navigate } from "react-router-dom"
import { Layout } from "@/app/layout"
import { LandingPage } from "@/pages/landing/LandingPage"
import { DashboardLayout } from "@/pages/dashboard/DashboardLayout"
import { Overview } from "@/pages/dashboard/Overview"
import { Transfer } from "@/pages/dashboard/Transfer"
import { Transactions } from "@/pages/dashboard/Transactions"
import { TrackTransfer } from "@/pages/dashboard/TrackTransfer"
import { HelpPage } from "@/pages/help/HelpPage"

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/help" element={<HelpPage />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Overview />} />
          <Route path="transfer" element={<Transfer />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="track" element={<TrackTransfer />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App
