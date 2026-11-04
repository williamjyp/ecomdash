import { useState,useEffect } from 'react'
import './Components.css'
import userImg from '../assets/default.png'
import { useNavigate } from 'react-router-dom';
function Navbar(){
    const [dibuka, setDibuka] = useState('');
    const [dataUser, setDataUser] = useState(null);
    const nav = useNavigate();
    useEffect(()=>{
    const storedUser = localStorage.getItem('user');
    if (storedUser){
      setDataUser(JSON.parse(storedUser));
    }
    },[]);

    const handleLogout = () => {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      alert("Anda sudah log out.");
      nav('/');
    }
     return (<aside className="fixed top-0 bg-slate-900 h-screen w-64 flex flex-col">
      <div className="flex flex-col overflow-y-auto">
        <div className="flex items-center justify-between h-14 px-9 bg-slate-950 border-b border-slate-800 text-blue-300">
          
          <h3 className="italic">ecom</h3>
          <button onClick={() => setDibuka(!dibuka)}>
            <img className="h-10 rounded-full hover:ring-4 hover:bg-blue-600 transition" src={userImg}></img>
          </button>
          {dibuka && (<div  className="z-10 mt-10 absolute right-0 bg-white border border-default-medium rounded-md shadow-lg w-44" type="button">
            <ul className="p-2 text-sm text-body font-medium">
              <li>
                Halo, {dataUser.username}
              </li>
              <li>
                <button onClick={handleLogout} className="inline-flex items-center text-gray-600 w-full hover:bg-neutral-gray-200 hover:text-heading rounded">Log Out</button>
              </li>
            </ul>
          </div>)
          }
        </div>
      </div>
      <nav className="sticky text-gray-200 m-2">
          {dataUser?.level === 1 && (<ul>
            <li>
              <button 
                        onClick={() => nav('/home')}
                        className="hover:text-blue-500 font-medium cursor-pointer">
              Home
              </button>
            </li>
            <li className="border-b border-t">
              <button 
                        onClick={() => nav('/listbarang')}
                        className="hover:text-blue-500 font-medium cursor-pointer">
              Barang
              </button>
            </li>
            <li className="border-b">
              <button 
                        onClick={() => nav('/listpesanan')}
                        className="hover:text-blue-500 font-medium cursor-pointer">
              Pesanan
              </button>
            </li>
          </ul>)}
          {dataUser?.level === 0 && (
            <ul>
            <li className="border-b border-t">
              <button 
                        onClick={() => nav('/keranjangbelanja')}
                        className="hover:text-blue-500 font-medium cursor-pointer">
              Keranjang Belanja
              </button>
            </li>
            <li className="border-b">
              <button 
                        onClick={() => nav('/riwayatpesanan')}
                        className="hover:text-blue-500 font-medium cursor-pointer">
              Riwayat Pesanan
              </button>
            </li>
          </ul>
          )}
      </nav>
    </aside>);
}


export default Navbar;