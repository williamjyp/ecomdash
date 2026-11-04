import { useState, useEffect } from 'react'
import './Pages.css';
import MainLayout from '../layouts/MainLayout';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function ListBarang(){
    const [daftarBarang, setDaftarBarang] = useState([]);
    const [bukaModal, setBukaModal] = useState(false);

    const [namaBarang, setNamaBarang] = useState('');
    const [stokBarang, setStokBarang] = useState('');
    const [jenisBarang, setJenisBarang] = useState('');
    const [harga, setHarga] = useState('');
    const [gambar, setGambar] = useState(null);
    const nav = useNavigate();
    const handleSubmit = async (e) =>{
        e.preventDefault()

        const formData = new FormData();
        formData.append('namabarang', namaBarang);
        formData.append('harga', harga);
        formData.append('jenisbarang', jenisBarang)
        formData.append('stok', stokBarang);
        formData.append('gambar', gambar);

        try{
            const token = localStorage.getItem('token');
            const resp = await axios.post('http://localhost:8080/api/barang', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'Authorization': `Bearer ${token}`
                }
            });
            alert(resp.data.message);
            nav('/listbarang');
        } catch (err){
            
        }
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
    return (<div className="bg-slate-200 min-h-screen flex items-start p-5">
        <MainLayout></MainLayout>
        <div className="bg-gray-300 rounded-md ml-70 flex flex-col p-3 shadow-md w-full">
            <h1 className="text-gray-900">Home</h1>
            <div className="border-0 shadow-sm rounded">
                <div className=" border-0 shadow-md p-2 flex flex-row justify-between">
                    <div>
                    <h1>List Barang</h1>
                    </div>
                    <div>
                        <button className="text-white bg-blue-500 border border-transparent shadow-xs font-medium leading-5 rounded-md px-3 py-1 hover:bg-blue-700" onClick={() => setBukaModal(true)}>Tambah Barang</button>
                        { bukaModal && (
                            <div className="fixed inset-0 z-10 max-w-lg max-h-[60vh] bg-neutral-200 overflow-y-auto mx-auto px-4 py-2 rounded-lg shadow-md">   
                                <form onSubmit={handleSubmit} className="flex flex-col">
                                    <div className="flex flex-row justify-between">
                                        <h3 className="text-xl font-bold text-gray-800">Buat Barang Terbaru</h3>
                                        <button 
                                                onClick={() => setBukaModal(false)}
                                            className="bg-red-500 text-white px-3 py-1 rounded"
                                        >x</button>
                                    </div>
                                    <label>
                                        Nama Barang:
                                    </label>
                                    <input type="text"  className="bg-white rounded-md p-2" placeholder="Nama Barang" value={namaBarang} onChange={(e) => setNamaBarang(e.target.value)}></input>
                                     <label>
                                        Jenis Barang:
                                    </label>
                                    <input type="text" className="bg-white rounded-md p-2" placeholder="Jenis Barang" value={jenisBarang} onChange={(e) => setJenisBarang(e.target.value)}></input>
                                    <label>
                                        Stok Awal:  
                                    </label>
                                    <input type="number" className="bg-white rounded-md p-2" placeholder="Stok Awal" value={stokBarang} onChange={(e) => setStokBarang(e.target.value)}></input>
                                    <label> 
                                        Harga
                                    </label>
                                    <input type="number" className="bg-white rounded-md p-2" placeholder="Harga" value={harga} onChange={(e) => setHarga(e.target.value)}></input>
                                    <label> 
                                        Gambar
                                    </label>
                                    <input type="file" className="bg-white rounded-md p-2" onChange={(e) => setGambar(e.target.files[0])}></input>
                                    <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 my-2 rounded">
                                        Simpan Barang
                                    </button>
                                </form>
                            </div>
                        )}
                    </div>
                </div>
                <div className='w-full'>
                  <ul>
                    {daftarBarang.length > 0 ? (daftarBarang.map((barang) =>
                     (<li key={barang._id} className="h-25 w-5xl bg-blue-50 rounded-lg shadow-mg p-5 m-2 flex flex-row justify-between">
                        <div className="flex flex-col">
                        <h3 className="text-gray-600">{barang.namabarang}</h3>
                        
                        <h1>{barang.jenisbarang}</h1>
                        </div>
                        <span className="italic">Stok: {barang.stok}</span>
                        <div>
                            <img  src={`http://localhost:8080/uploads/${barang.gambarbarang}`} 
                                  alt={barang.namabarang} 
                                  className="w-12 h-12 object-cover rounded"
                             />
                        </div>
                      </li>)))
                    : (
                      <li key="kosong" className="h-20 w-5xl bg-blue-50 rounded-lg shadow-mg p-5 m-2">
                        <h3 className="text-gray-600">Silahkan tambah barang terbaru</h3>
                    
                      </li>)
                    }
                  </ul>   
                </div>
            </div>

        </div>
    </div>)

}

export default ListBarang;

