import { useState, useEffect } from 'react'
import './Pages.css';
import MainLayout from '../layouts/MainLayout';
import axios from 'axios';

function ListPesanan(){
    const [daftarPesanan, setDaftarPesanan] = useState([]);

    const handleStatusChange = async (pesananId, statusBaru) => {
        const token = localStorage.getItem('token');

        const resp = await axios.put(`http://localhost:8080/api/pesanan/${pesananId}/status`, {
            status: statusBaru
        }, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        alert(resp.data.message)        
        setDaftarPesanan((prevPesanan) => 
            prevPesanan.map((pesanan) => 
                pesanan._id === pesananId ? { ...pesanan, status: statusBaru } : pesanan
            )
        );
    }
    useEffect(()=>{
        const fetchPesanan = async() => {
            try {
                const resp = await axios.get('http://localhost:8080/api/pesanan');
                setDaftarPesanan(resp.data.data);   
            }
            catch(err) {
            }
        };

        fetchPesanan();
    },[]);

    return(
        <div className="bg-slate-200 min-h-screen flex items-start p-5">
                <MainLayout></MainLayout>
                <div className="bg-gray-300 rounded-md ml-70 flex flex-col p-3 shadow-md w-full">
                    <h1 className="text-gray-900">Home</h1>
                    <div className="border-0 shadow-sm rounded">
                        <div className=" border-0 shadow-md p-2 flex flex-row justify-between">
                            <div>
                            <h1>List Pesanan</h1>
                            </div>
                        </div>
                        <div className='w-full'>
                          <ul>
                            {daftarPesanan.length > 0 ? (daftarPesanan.map((pesanan) =>
                             (<li key={pesanan._id} className="max-h-auto w-5xl bg-blue-50 rounded-lg shadow-mg p-5 m-2 flex flex-row justify-between">
                                <div className="flex flex-col">
                                <h3 className="text-gray-600">{pesanan.pengguna.username}</h3>
                                <span>{pesanan.pengguna.email}</span>
                                
                                <select 
                                    value={pesanan.status} 
                                    onChange={(e) => handleStatusChange(pesanan._id, e.target.value)}
                                    className="p-1 border rounded bg-white text-black font-semibold text-sm cursor-pointer shadow-sm"
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="Diproses">Diproses</option>
                                    <option value="Dikirim">Dikirim</option>
                                    <option value="Sampai">Selesai</option>
                                    <option value="Dibatalkan">Dibatalkan</option>
                                </select>
                                </div>
                                <div className="flex flex-col">
                                <span>Dipesan tanggal {pesanan.createdAt}</span>
                                <div className="w-200 mx-auto bg-gray-400 rounded-xl ml-2">
                                    <ul>
                                        {pesanan.barangpesanan.map((item, index) => (
                                            <li key="kosongan" className="flex flex-row justify-between p-2 rounded-xl shadow-lg">
                                               <div className="flex flex-col">
                                                <h3 className="text-gray-600">{item.namabarang}</h3>
                                                <span>Stok: {item.jumlah} * { item.harga } = { item.jumlah * item.harga}</span>
                                               </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                </div>
                              </li>)))
                            : (
                              <li key="kosong" className="h-20 w-5xl bg-blue-50 rounded-lg shadow-mg p-5 m-2">
                                <h3 className="text-gray-600">Belum ada pesanan yang masuk</h3>
                                    <div className="w-40 mx-auto">
                                        <ul>
                                            <li key="kosongan">
                                                <p>Barang belum ada</p>
                                            </li>
                                        </ul>
                                    </div>
                              </li>)
                            }
                          </ul>   
                        </div>
                    </div>
        
                </div>
            </div>
    )
}



export default ListPesanan;

