import React, {useState} from 'react';
import api from '../../services/api';
import { useNavigate } from 'react-router-dom';

export default function Register(){
  const [username,setUsername] = useState('');
  const [password,setPassword] = useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/register/register/', {username, password});
      alert('registered');
      nav('/login');
    } catch(e){
      alert('Register failed');
    }
  };
  return (
    <div className="row justify-content-center">
      <div className="col-md-4">
        <h3>Register</h3>
        <form onSubmit={submit}>
          <input className="form-control mb-2" placeholder="username" value={username} onChange={e=>setUsername(e.target.value)} />
          <input type="password" className="form-control mb-2" placeholder="password" value={password} onChange={e=>setPassword(e.target.value)} />
          <button className="btn btn-success w-100">Register</button>
        </form>
      </div>
    </div>
  );
}
