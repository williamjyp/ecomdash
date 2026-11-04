import { useState } from 'react'
import './Pages.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


function Login(){
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const nav = useNavigate();
    const handleLogin = async (e) =>{
        e.preventDefault();

        try {
            const resp = await axios.post('http://localhost:8080/api/login',
                {
                    username,
                    password
                }
            );
            
            localStorage.setItem('token', resp.data.token);
            localStorage.setItem('user', JSON.stringify(resp.data.user));

            if (resp.data.user.level === 1){
                nav('/home');
            }
            else {
                nav('/keranjangbelanja');
            }

        } catch (err) {
            alert(err.resp?.data?.message);
        }
    }
    return(
    <div className="bg-white-200 min-h-screen flex items-center p-5">
      <div className="max-w-5xl flex items-center mx-auto justify-center rounded-md shadow-md bg-slate-200 p-10 flex-col">
        <h1 className="italic text-blue-500">ecom</h1>
        <h3 className="text-3xl font-bold text-blue-600">
         Login
        </h3>
        <form onSubmit={handleLogin}>
        <div className="mt-4"> 
          <input type="text" className="w-full bg-white border border-default-medium rounded-base rounded-md px-3 " placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} >
          </input>
        </div>
        <div className="mt-4">
          <input type="password" className="w-full bg-white border border-default-medium rounded-base rounded-md px-3 " placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}>
          </input>
        </div>
        <button type="submit" className="text-white bg-blue-500 border border-transparent shadow-xs font-medium leading-5 mt-4 rounded-md px-3 py-2 hover:bg-blue-700">Log In</button>
        </form>
      </div>
    </div>
    );

}

export default Login