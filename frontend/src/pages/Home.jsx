import { useState, useEffect } from 'react'
import './Pages.css';
import MainLayout from '../layouts/MainLayout';
import axios from 'axios';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, createHorizontalChart,
  ResponsiveContainer
} from 'recharts';

function Home(){
    const [data, setData] = useState([]);

    useEffect(() => {
        const fetchData = async ()=>{
            try {
            const resp = await axios.get('http://localhost:8080/api/dashboard/penjualan-per-hari');
            setData(resp.data.data);
            
            } catch (err){
                
            }
        }

        fetchData();
    },[]);
    return (
    <div className="bg-slate-200 min-h-screen flex items-start p-5">
        <MainLayout></MainLayout>
        <div className="bg-gray-300 rounded-md ml-70 flex flex-col p-3 shadow-md w-full">
            <h1 className="text-gray-900">Home</h1>
            <div style={{ width: '100%', height: '350px' }}>
                <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgb(255, 255, 255)" />
                    <XAxis dataKey="_id" />
                    <YAxis />
                    <Tooltip />
                    <Line 
                        type="monotone" 
                        dataKey="totalpenjualan" 
                        stroke="#10b981" 
                        strokeWidth={3} 
                        activeDot={{ r: 8 }} 
                    />
                </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    </div>)

}

export default Home