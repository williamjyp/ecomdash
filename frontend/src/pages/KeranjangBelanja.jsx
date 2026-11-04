import { useState, useEffect } from 'react'
import './Pages.css';
import MainLayout from '../layouts/MainLayout';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


function KeranjangBelanja(){
    const [daftarBarang, setDaftarBarang] = useState([]);
    const [bukaModal, setBukaModal] = useState(false);
    const [daftarBelanja, setDaftarBelanja] =  useState([]);
    const [alamat, setAlamat] = useState('');
    const [hargaTotal, setHargaTotal] = useState('');
    const [dataUser, setDataUser] = useState(null);
    const nav = useNavigate();
    const handleCheckout = async () => {
        if (daftarBelanja.length === 0) {
            alert("Keranjang belanja masih kosong");
            return;
        }

        if (!alamat.trim()) {
            alert("Harap isi alamat pengiriman terlebih dahulu");
            return;
        }

        try {
            const token = localStorage.getItem('token');
            const hitungTotalHarga = daftarBelanja.reduce((total, item) => {
                return total + (item.harga * item.jumlah);
            }, 0);
            const storedUser = localStorage.getItem('user');
            if (storedUser){
                setDataUser(JSON.parse(storedUser));
            }
          
             const dataPesanan = {
                 pengguna: dataUser.id,
                 barangpesanan: daftarBelanja.map((item) => ({
                    barang: item.id,
                    namabarang: item.namabarang,
                    harga: item.harga,       
                    jumlah: item.jumlah
                })),
                hargatotal: hargaTotal || hitungTotalHarga,
                alamat: alamat
            };
            const resp = await axios.post('http://localhost:8080/api/pesanan', dataPesanan, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            alert(resp.data.message);
            setDaftarBelanja([]);
            setAlamat('');
            setHargaTotal('');
            setBukaModal(false);
            nav('/keranjangbelanja');
        } catch (err){

        }

    }
    const handleItemClick = (itemClick) => {
        setDaftarBelanja((prevDaftar)=>{
            const barangAda = prevDaftar.find((item) => item.id === itemClick.id)
            
            if (barangAda){
                if (barangAda.jumlah >= itemClick.stok) {
                    alert("Stok ini sudah habis!");
                    return prevDaftar;
                }
                return prevDaftar.map((item) => item.id === itemClick.id ? {...item, jumlah: item.jumlah+1} : item)   
            }
            else {
                if (itemClick.stok <= 0) {
                    alert("Stok barang ini kosong!");
                    return prevDaftar;
                }
                return [...prevDaftar,{ ...itemClick,jumlah: 1}];
            }
        })

        setBukaModal(true);
    }

    const handleBelanjaClick = (belanjaClick) => {
        setDaftarBelanja((prevDaftar) => {
           return prevDaftar.filter((item) => item.id !== belanjaClick.id);
        })
    }
    useEffect(()=>{
        const fetchBarang = async() => {
            try {
                const resp = await axios.get('http://localhost:8080/api/barang');
                setDaftarBarang(resp.data.data);   
            }
            catch(err) {
            }
        };

        fetchBarang();
    },[]);

    return(
        <div className="bg-slate-200 min-h-screen flex items-start p-5">
                <MainLayout></MainLayout>
                <div className="bg-gray-300 rounded-md ml-70 flex flex-col p-3 shadow-md w-full">
                    <h1 className="text-gray-900">Keranjang Belanja</h1>
                    <div className="border-0 shadow-sm rounded">
                        <div className=" border-0 shadow-md p-2 flex flex-row justify-between">
                            <div>
                            <h1>List Barang</h1>
                            </div>
                        </div>
                                                { bukaModal && (
                                                    <div className="fixed rounded-lg max-w-lg max-h-[60vh] ml-230 mt-70 inset-0 bg-blue-200 z-40 flex justify-end items-end p-4">
                                                        <div className="flex flex-col">
                                                        <ul>
                                                             {daftarBelanja.length > 0 ? (daftarBelanja.map((belanja) => 
                                                             <li onClick={() => handleBelanjaClick(belanja)} className="rounded-lg bg-gray-200 w-120 h-10 shadow-md p-2 flex justify-between">
                                                                <h1>{belanja.namabarang}</h1>
                                                                <h1>Jumlah: {belanja.jumlah}</h1>
                                                             </li>)): (<li><p>Tambah Barang Terlebih Dahulu</p></li>)
                                                             }
                                                        </ul>
                                                        {
                                                         daftarBelanja.length > 0 && (
                                                            <div>
                                                        <input type="text" className="bg-white rounded-md p-3" placeholder="Alamat yang Dituju" value={alamat} onChange={(e) => setAlamat(e.target.value)}></input> 
                                                        <button onClick={handleCheckout} className="bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 my-2 rounded">Submit</button>
                                                            </div>
                                                         )
                                                        }
                                                      
                                                        </div>
                                                    </div>
                                                )}
                    </div>
                    <div className='w-full'>
                        <ul>
                        {daftarBarang.length > 0 ? (daftarBarang.map((barang) =>
                        (<li key={barang._id} onClick={() => handleItemClick(barang)} className="h-25 w-5xl bg-blue-50 rounded-lg shadow-mg p-5 m-2 flex flex-row justify-between hover:bg-gray-400">
                            <div className="flex flex-col">
                            <h3 className="text-gray-600">{barang.namabarang}</h3>
                            
                            <h1>{barang.jenisbarang}</h1>
                            </div>
                            <span className="italic">Harga: {barang.harga} Stok: {barang.stok}</span>
                            <div>
                                <img  src={`http://localhost:8080/uploads/${barang.gambarbarang}`} 
                                    alt={barang.namabarang} 
                                    className="w-12 h-12 object-cover rounded"
                                />
                            </div>
                        </li>)))
                        : (
                        <li key="kosong" className="h-20 w-5xl bg-blue-50 rounded-lg shadow-mg p-5 m-2">
                            <h3 className="text-gray-600">Tidak ada barang yang baru sekarang</h3>
                        
                        </li>)
                        }
                        </ul>   
                    </div>
                </div>
        </div>
    );
}

export default KeranjangBelanja; 