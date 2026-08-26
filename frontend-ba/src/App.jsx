import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PusatLayout from './apps/super_admin/layouts/PusatLayout';
import Dashboard from './apps/super_admin/pages/Dashboard';
import ManageAkun from './apps/super_admin/pages/ManageAkun';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* PusatLayout HANYA dipanggil satu kali di sini sebagai pembungkus utama */}
        <Route element={<PusatLayout />}>
          
          <Route path="/" element={<Dashboard />} />
          <Route path="/manage-akun" element={<ManageAkun />} />
          
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;