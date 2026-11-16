import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Login from './pages/Login';
import Home from './pages/Home';
import ListBarang from './pages/ListBarang';
import ListPesanan from './pages/ListPesanan';
import KeranjangBelanja from './pages/KeranjangBelanja';
import RiwayatPesanan from './pages/RiwayatPesanan';
import { RequireAuth, GuestOnly } from './components/Guards';

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<GuestOnly />}>
          <Route path="/" element={<Login />} />
        </Route>

        <Route element={<RequireAuth level={1} />}>
          <Route path="/home" element={<Home />} />
          <Route path="/listbarang" element={<ListBarang />} />
          <Route path="/listpesanan" element={<ListPesanan />} />
        </Route>

        <Route element={<RequireAuth level={0} />}>
          <Route path="/keranjangbelanja" element={<KeranjangBelanja />} />
          <Route path="/riwayatpesanan" element={<RiwayatPesanan />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
