import { LayoutDashboard, User, Settings } from 'lucide-react';

const Sidebar = () => {
  return (
    <div className="h-screen w-64 bg-white shadow-md px-6 py-8 hidden md:flex flex-col justify-between">
      <div>
        <h1 className="text-2xl font-bold text-blue-600 mb-10">Kannan Admin</h1>
        <nav className="flex flex-col gap-6 text-gray-700">
          <a href="#" className="flex items-center gap-3 hover:text-blue-600">
            <LayoutDashboard size={20} /> Dashboard
          </a>
          <a href="#" className="flex items-center gap-3 hover:text-blue-600">
            <User size={20} /> Profile
          </a>
          <a href="#" className="flex items-center gap-3 hover:text-blue-600">
            <Settings size={20} /> Settings
          </a>
        </nav>
      </div>
      <p className="text-sm text-gray-400">&copy; 2025 Dashboard</p>
    </div>
  );
};

export default Sidebar;
