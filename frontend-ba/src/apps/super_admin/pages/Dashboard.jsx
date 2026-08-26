// src/apps/super_admin/pages/Dashboard.jsx
import StatCard from '../../../shared/components/StatCard';
import ActivityChart from '../components/ActivityChart';
import InventoryTable from '../components/InventoryTable';

export default function Dashboard() {
  return (
    <div className="p-8 bg-[#F8F9FA] min-h-screen">

      {/* 4 KARTU STATISTIK */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard 
          title="Total Kanwil" 
          value="40689" 
          percentage="8.5%" 
          isPositive={true} 
          subtitle="Sedang Online" 
          icon={<div className="text-green-500 text-xl">👥</div>} 
        />
        <StatCard 
          title="Total Gudang" 
          value="10293" 
          percentage="1.2%" 
          isPositive={true} 
          subtitle="Telah didata" 
          icon={<div className="text-yellow-500 text-xl">📦</div>} 
        />
        <StatCard 
          title="Fumigasi Spraying" 
          value="89000" 
          percentage="4.3%" 
          isPositive={true} 
          subtitle="Telah dilaksanakan" 
          icon={<div className="text-purple-500 text-xl">💊</div>} 
        />
        <StatCard 
          title="Spraying" 
          value="2040" 
          percentage="1.8%" 
          isPositive={true} 
          subtitle="Telah dilaksanakan" 
          icon={<div className="text-red-500 text-xl">🧪</div>} 
        />
      </div>

      {/* GRAFIK AKTIVITAS */}
        <ActivityChart />
        <InventoryTable />

    </div>
  );
}