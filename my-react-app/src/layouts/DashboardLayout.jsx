import { Outlet, Link } from "react-router-dom";

export default function DashboardLayout() {
  return (
    <div className="flex min-h-screen">

      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-4">
        <h2 className="text-xl font-bold mb-6">Dashboard</h2>

        <nav className="flex flex-col gap-4">
          <Link to="overview">Overview</Link>
          <Link to="transactions">Transactions</Link>
          <Link to="settings">Settings</Link>
        </nav>
      </aside>

      {/* Main content area */}
      <div className="flex-1 bg-gray-100">
        
        {/* Header */}
        <header className="p-4 bg-white shadow">
          <h1 className="text-lg font-semibold">Miura Capital Finance</h1>
        </header>

        {/* Dynamic content */}
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
