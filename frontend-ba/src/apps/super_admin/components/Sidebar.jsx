// src/apps/super_admin/components/Sidebar.jsx
import { Link, useLocation } from 'react-router-dom';

export default function Sidebar() {
  const location = useLocation();

  // Daftar menu tanpa ikon sesuai desain baru
  const menuItems = [
    { name: 'Dashboard', path: '/' },
    { name: 'Manage Akun', path: '/manage-akun' },
    { name: 'Stok Inventaris', path: '/stok' },
    { name: 'Aktivitas View', path: '/aktivitas' },
    { name: 'Master Data', path: '/master' },
  ];

  const pageItems = [
    { name: 'File Manager', path: '/file-manager' },
    { name: 'Calender', path: '/calender' },
    { name: 'Kontak', path: '/kontak' },
  ];

  return (
    // Latar belakang putih dengan garis batas di kanan
    <aside className="w-64 bg-white border-r border-gray-100 flex flex-col min-h-screen fixed left-0 top-0 z-20">
      
      {/* Logo Area */}
      <div className="h-20 flex items-center justify-center">
        <h1 className="text-xl font-bold tracking-wide">
          <span className="text-red-500">UB</span> <span className="text-blue-600">Jastasma</span>
        </h1>
      </div>

      <div className="flex-1 overflow-y-auto mt-4">
        {/* Main Menu */}
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.name} className="relative">
                {/* Indikator garis biru di sisi paling kiri untuk menu aktif */}
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 rounded-r-md"></div>
                )}
                
                <Link
                  to={item.path}
                  className={`block mx-4 px-6 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive 
                      ? 'bg-[#5372F0] text-white shadow-sm' // Warna tombol aktif
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900' // Warna tombol pasif
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Garis Pemisah */}
        <div className="mx-8 my-6 border-t border-gray-100"></div>

        {/* Section: PAGES */}
        <div className="mb-2 px-10">
          <p className="text-xs font-semibold text-gray-400 tracking-wider">PAGES</p>
        </div>
        <ul className="space-y-1">
          {pageItems.map((item) => (
            <li key={item.name}>
              <Link
                to={item.path}
                className="block mx-4 px-6 py-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Garis Pemisah */}
        <div className="mx-8 my-6 border-t border-gray-100"></div>

        {/* Bottom Menu (Settings & Logout) */}
        <ul className="space-y-1 mb-8">
          <li>
            <button className="w-full text-left mx-4 px-6 py-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors">
              Settings
            </button>
          </li>
          <li>
            <button className="w-full text-left mx-4 px-6 py-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors">
              Logout
            </button>
          </li>
        </ul>
      </div>
    </aside>
  );
}