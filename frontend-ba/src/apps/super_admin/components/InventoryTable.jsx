// src/apps/super_admin/components/InventoryTable.jsx

export default function InventoryTable() {
  // Data simulasi (Mock Data) sesuai desain
  const tableData = [
    { id: 1, nama: 'Fumigasi', jenis: 'Fumigan', kanwil: 'D.I.Yogyakarta', jumlah: 423, status: 'Tersedia' },
    { id: 2, nama: 'Spraying', jenis: 'Insektisida', kanwil: 'Jawa Timur', jumlah: 150, status: 'Tersedia' },
    { id: 3, nama: 'Fumigasi', jenis: 'Fumigan', kanwil: 'Jawa Barat', jumlah: 12, status: 'Menipis' },
  ];

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      
      {/* Header Tabel & Filter */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Data Persediaan Obat</h2>
        <div className="flex space-x-3">
          <select className="border border-gray-200 rounded-lg px-4 py-1.5 text-sm text-gray-500 outline-none focus:border-blue-500 bg-gray-50">
            <option>Semua Kanwil</option>
          </select>
          <select className="border border-gray-200 rounded-lg px-4 py-1.5 text-sm text-gray-500 outline-none focus:border-blue-500 bg-gray-50">
            <option>Semua Obat</option>
          </select>
          <select className="border border-gray-200 rounded-lg px-4 py-1.5 text-sm text-gray-500 outline-none focus:border-blue-500 bg-gray-50">
            <option>Hari Ini</option>
          </select>
        </div>
      </div>

      {/* Area Tabel */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50/50 text-gray-800 font-semibold text-sm border-b border-gray-100">
              <th className="p-4 rounded-tl-xl whitespace-nowrap">Nama Obat</th>
              <th className="p-4 whitespace-nowrap">Jenis</th>
              <th className="p-4 whitespace-nowrap">Kanwil</th>
              <th className="p-4 whitespace-nowrap">Jumlah</th>
              <th className="p-4 rounded-tr-xl whitespace-nowrap">Status</th>
            </tr>
          </thead>
          <tbody>
            {tableData.map((row) => (
              <tr key={row.id} className="border-b border-gray-50 text-sm text-gray-500 hover:bg-gray-50/30 transition-colors">
                <td className="p-4">{row.nama}</td>
                <td className="p-4">{row.jenis}</td>
                <td className="p-4">{row.kanwil}</td>
                <td className="p-4">{row.jumlah}</td>
                <td className="p-4">
                  {/* Logika warna status (Hijau jika Tersedia, Kuning jika Menipis) */}
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold
                    ${row.status === 'Tersedia' ? 'bg-[#E5F9F4] text-[#00B69B]' : 'bg-yellow-100 text-yellow-600'}
                  `}>
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}