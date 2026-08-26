import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

export default function PusatLayout() {
  return (
    <div className="flex min-h-screen bg-[#F8F9FA]">
      {/* Komponen Sidebar dipasang di kiri (fixed) */}
      <Sidebar />

      {/* Area Utama (Digeser ke kanan seukuran lebar sidebar) */}
      <div className="flex-1 ml-64 flex flex-col">
        {/* Header dipasang di atas */}
        <Header />

        {/* Komponen Outlet ini adalah tempat di mana halaman (seperti Dashboard.jsx) akan disuntikkan */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-[#F8F9FA]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}