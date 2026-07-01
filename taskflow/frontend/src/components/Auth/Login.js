import React, {useState} from 'react';
import api from '../../services/api';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [username,setUsername] = useState('');
  const [password,setPassword] = useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/token/', {username, password});
      localStorage.setItem('access_token', res.data.access);
      localStorage.setItem('refresh_token', res.data.refresh);
      nav('/');
    } catch(err){
      alert('Login failed');
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-4">
        <h3>Login</h3>
        <form onSubmit={submit}>
          <input className="form-control mb-2" placeholder="username" value={username} onChange={e=>setUsername(e.target.value)} />
          <input type="password" className="form-control mb-2" placeholder="password" value={password} onChange={e=>setPassword(e.target.value)} />
          <button className="btn btn-primary w-100">Login</button>
        </form>
      </div>
    </div>
  );
}
