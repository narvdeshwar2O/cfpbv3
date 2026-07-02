import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import { FilterBar } from "@/components/layout/filter-bar"
import { AuthGuard } from "@/components/auth/auth-guard"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthGuard>
      <div className="flex h-screen bg-slate-50 overflow-hidden">
        <Sidebar />
        <div className="flex flex-col flex-1 overflow-hidden">
          <Header />
          <FilterBar />
          <main className="flex-1 overflow-y-auto p-3">
            <div className="w-full">
              {children}
            </div>
          </main>
        </div>
      </div>
    </AuthGuard>
  )
}
