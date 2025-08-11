
import React, {useState} from 'react';
import axios from 'axios';

export default function DoctorLogin({onLogin}){
  const [email, setEmail] = useState('antaha1974@gmail.com');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const handle = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', {email, password});
      localStorage.setItem('clinic_token', res.data.token);
      onLogin(res.data.doctorId);
    } catch (e) { setErr('خطأ في الدخول'); }
  };
  return (
    <div className="p-6">
      <button className="btn mb-4" onClick={()=> window.location.reload()}>رجوع</button>
      <h2 className="text-xl font-semibold">Doctor Login</h2>
      <form onSubmit={handle} className="space-y-3">
        <div><input value={email} onChange={e=> setEmail(e.target.value)} className="w-full p-2 rounded border" /></div>
        <div><input value={password} onChange={e=> setPassword(e.target.value)} type="password" className="w-full p-2 rounded border" /></div>
        <button className="btn" type="submit">Login</button>
        {err && <div className="text-red-600">{err}</div>}
      </form>
    </div>
  );
}
