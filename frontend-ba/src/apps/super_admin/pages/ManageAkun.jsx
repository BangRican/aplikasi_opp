import { useState, useRef, useEffect } from 'react';

export default function ManageAkun() {
  // State untuk melacak tabel mana yang sedang aktif
  const [activeTab, setActiveTab] = useState('kanwil'); // 'kanwil' atau 'gudang'
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Menutup dropdown jika user mengklik di luar area dropdown
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Data Simulasi Tabel Kanwil
  const dataKanwil = [
    { id: '00001', kanwil: 'D.I.Yogyakarta', username: '089 Kutch Green Apt. 448', password: '04 Sep 2026', noAdmin: 'Electric' },
    { id: '00002', kanwil: 'Jawa Timur', username: '979 Immanuel Ferry Suite 526', password: '28 May 2026', noAdmin: 'Book' },
    { id: '00003', kanwil: 'DKI Jakarta', username: '8587 Frida Ports', password: '23 Nov 2026', noAdmin: 'Medicine' },
  ];

  // Data Simulasi Tabel Gudang
  const dataGudang = [
    { id: '00001', kanwil: 'D.I.Yogyakarta', kancab: '089 Kutch Green Apt. 448', komper: '04 Sep 2026', totalGudang: 'Electric' },
    { id: '00002', kanwil: 'Jawa Timur', kancab: '979 Immanuel Ferry Suite 526', komper: '28 May 2026', totalGudang: 'Book' },
    { id: '00003', kanwil: 'DKI Jakarta', kancab: '8587 Frida Ports', komper: '23 Nov 2026', totalGudang: 'Medicine' },
  ];

  return (
    <div className="p-8 bg-[#F8F9FA] min-h-screen">
      
      {/* HEADER & DROPDOWN JUDUL */}
      <div className="mb-6 relative" ref={dropdownRef}>
        <div 
          className="flex items-center cursor-pointer select-none inline-flex"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        >
          <h1 className="text-3xl font-bold text-gray-800 mr-3">
            {activeTab === 'kanwil' ? 'Manage Akun Kanwil' : 'Manage Akun Gudang'}
          </h1>
          {/* Ikon panah (berputar jika dropdown terbuka) */}
          <svg 
            className={`w-6 h-6 text-gray-800 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} 
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
          </svg>
        </div>

        {/* Menu Dropdown yang melayang */}
        {isDropdownOpen && (
          <div className="absolute top-12 left-0 w-64 bg-[#E5F4FA] rounded-xl shadow-lg border border-gray-100 py-2 z-10">
            <button
              onClick={() => { setActiveTab('kanwil'); setIsDropdownOpen(false); }}
              className={`w-full text-left px-6 py-3 text-lg font-bold transition-colors ${activeTab === 'kanwil' ? 'text-blue-800' : 'text-gray-600 hover:bg-white/50'}`}
            >
              Manage Akun Kanwil
            </button>
            <button
              onClick={() => { setActiveTab('gudang'); setIsDropdownOpen(false); }}
              className={`w-full text-left px-6 py-3 text-lg font-bold transition-colors ${activeTab === 'gudang' ? 'text-blue-800' : 'text-gray-600 hover:bg-white/50'}`}
            >
              Manage Akun Gudang
            </button>
          </div>
        )}
      </div>

      {/* AREA TOMBOL AKSI (Berdasarkan Tab Aktif) */}
      <div className="mb-6 flex justify-end">
        {activeTab === 'kanwil' ? (
          <button className="bg-[#5372F0] hover:bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium transition-colors shadow-sm">
            + Tambah Akun Kanwil
          </button>
        ) : (
          <div className="relative w-full">
            <input 
              type="text" 
              placeholder="Search" 
              className="w-full bg-white border border-gray-200 rounded-xl px-12 py-3 text-sm focus:outline-none focus:border-blue-500 shadow-sm"
            />
            {/* Ikon Kaca Pembesar */}
            <svg className="w-5 h-5 text-gray-400 absolute left-4 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        )}
      </div>

      {/* AREA TABEL UTAMA */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 text-xs font-bold text-gray-600 uppercase tracking-wider">
              <th className="p-5">ID</th>
              <th className="p-5">KANWIL</th>
              
              {/* Kolom Berbeda Tergantung Tab */}
              {activeTab === 'kanwil' ? (
                <>
                  <th className="p-5">USERNAME</th>
                  <th className="p-5">PASSWORD</th>
                  <th className="p-5">NO. ADMIN</th>
                </>
              ) : (
                <>
                  <th className="p-5">KANCAB</th>
                  <th className="p-5">KOMPER</th>
                  <th className="p-5">TOTAL GUDANG</th>
                </>
              )}
              
              <th className="p-5 text-center">ACTION</th>
            </tr>
          </thead>
          <tbody>
            {(activeTab === 'kanwil' ? dataKanwil : dataGudang).map((row) => (
              <tr key={row.id} className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors text-sm text-gray-600">
                <td className="p-5">{row.id}</td>
                <td className="p-5">{row.kanwil}</td>
                
                {activeTab === 'kanwil' ? (
                  <>
                    <td className="p-5">{row.username}</td>
                    <td className="p-5">{row.password}</td>
                    <td className="p-5">{row.noAdmin}</td>
                  </>
                ) : (
                  <>
                    <td className="p-5">{row.kancab}</td>
                    <td className="p-5">{row.komper}</td>
                    <td className="p-5">{row.totalGudang}</td>
                  </>
                )}

                <td className="p-5 flex justify-center space-x-4">
                  {/* Ikon Edit (Pensil Biru) */}
                  <button className="text-blue-500 hover:text-blue-700 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  {/* Ikon Hapus (Tempat Sampah Merah) */}
                  <button className="text-red-500 hover:text-red-700 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* PAGINASI (Bagian Bawah Tabel) */}
        <div className="p-4 flex items-center justify-between text-xs text-gray-500 bg-white">
          <span>Showing 1-09 of 78</span>
          <div className="flex space-x-2">
            <button className="p-2 border border-gray-200 rounded hover:bg-gray-50">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button className="p-2 border border-gray-200 rounded hover:bg-gray-50">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}