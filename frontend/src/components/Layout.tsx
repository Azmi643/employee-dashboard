import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white p-6">
        <h2 className="text-xl font-bold mb-10">Northwind HR</h2>
        <nav className="space-y-4">
          <a href="/dashboard" className="block p-2 hover:bg-slate-800 rounded">Dashboard</a>
          <a href="#" className="block p-2 hover:bg-slate-800 rounded">Employees</a>
        </nav>
      </aside>
      
      {/* Main Content */}
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
};
export default Layout;