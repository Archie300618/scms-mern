import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [f, setF] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setLoading(true);
    try { await login(f.email, f.password); toast.success('Welcome back!'); nav('/'); }
    catch (err) { toast.error(err.response?.data?.message || 'Login failed'); }
    finally { setLoading(false); }
  };
  return (
    <div className="min-h-screen grid place-items-center bg-gradient-to-br from-brand-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-4">
      <form onSubmit={submit} className="card w-full max-w-md space-y-4">
        <h1 className="text-2xl font-bold">Sign in</h1>
        <p className="text-sm text-slate-500">AI Smart Complaint Management System</p>
        <input className="input" placeholder="Email" type="email" required value={f.email} onChange={e=>setF({...f,email:e.target.value})} />
        <input className="input" placeholder="Password" type="password" required value={f.password} onChange={e=>setF({...f,password:e.target.value})} />
        <button disabled={loading} className="btn-primary w-full justify-center">{loading?'Signing in...':'Sign in'}</button>
        <p className="text-sm text-center">No account? <Link to="/signup" className="text-brand-600">Sign up</Link></p>
      </form>
    </div>
  );
}
