import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import axios from 'axios';
import Login from './pages/Login';
import Home from './pages/Home';
import ListBarang from './pages/ListBarang';
import ListPesanan from './pages/ListPesanan';
import KeranjangBelanja from './pages/KeranjangBelanja';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import RiwayatPesanan from './pages/RiwayatPesanan'

function App() {
  return (
    <Router>
      <Routes>
         <Route path="/" element={<Login></Login>} />
         <Route path="/home" element={<Home></Home>}/>
         <Route path="/listbarang" element={<ListBarang></ListBarang>}/>
         <Route path="/listpesanan" element={<ListPesanan></ListPesanan>}/>
         <Route path="/keranjangbelanja" element={<KeranjangBelanja></KeranjangBelanja>}/>
         <Route path="/riwayatpesanan" element={<RiwayatPesanan></RiwayatPesanan>}/>
      </Routes>
    </Router>
  );
}

export default App;
