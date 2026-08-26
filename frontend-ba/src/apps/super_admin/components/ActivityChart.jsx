import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Data simulasi (Mock Data) menyesuaikan dengan nama provinsi di desain Anda
const dataAktivitas = [
  { wilayah: 'D.I.Yogyakarta', fumigasi: 87, spraying: 62 },
  { wilayah: 'Jawa Timur', fumigasi: 87, spraying: 62 },
  { wilayah: 'Jawa Barat', fumigasi: 87, spraying: 62 },
  { wilayah: 'D.K.I Jakarta', fumigasi: 87, spraying: 62 },
  { wilayah: 'Kalimantan Barat', fumigasi: 87, spraying: 62 },
  { wilayah: 'Sumatra Utara', fumigasi: 87, spraying: 62 },
];

export default function ActivityChart() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
      {/* Bagian Header Grafik & Filter */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Data Aktivitas</h2>
        <div className="flex space-x-3">
          <select className="border border-gray-200 rounded-lg px-4 py-1.5 text-sm text-gray-500 outline-none focus:border-blue-500">
            <option>Semua</option>
          </select>
          <select className="border border-gray-200 rounded-lg px-4 py-1.5 text-sm text-gray-500 outline-none focus:border-blue-500">
            <option>Semua</option>
          </select>
          <select className="border border-gray-200 rounded-lg px-4 py-1.5 text-sm text-gray-500 outline-none focus:border-blue-500">
            <option>Semua</option>
          </select>
        </div>
      </div>

      {/* Area Grafik Recharts */}
      <div className="h-[350px] w-full mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={dataAktivitas} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            {/* Garis bantu horizontal (putus-putus) */}
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
            
            {/* Sumbu X (Nama Wilayah) */}
            <XAxis 
              dataKey="wilayah" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#9CA3AF', fontSize: 12 }} 
              dy={10} 
            />
            
            {/* Sumbu Y (Angka 0 - 100) */}
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#9CA3AF', fontSize: 12 }} 
            />
            
            {/* Tooltip saat di-hover */}
            <Tooltip 
              cursor={{ fill: '#F3F4F6' }} 
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} 
            />
            
            {/* Keterangan Warna (Legend) */}
            <Legend 
              iconType="square" 
              wrapperStyle={{ paddingTop: '20px' }} 
            />
            
            {/* Batang Grafik */}
            <Bar dataKey="fumigasi" name="Fumigasi Spraying" fill="#6366F1" radius={[4, 4, 0, 0]} barSize={15} />
            <Bar dataKey="spraying" name="Spraying" fill="#EF4444" radius={[4, 4, 0, 0]} barSize={15} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}