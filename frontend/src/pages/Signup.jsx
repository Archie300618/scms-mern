import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext.jsx';

export default function Signup() {
  const { signup } = useAuth();
  const nav = useNavigate();
  const [f, setF] = useState({ name:'', email:'', password:'', confirm:'' });
  const [loading, setLoading] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    if (f.password !== f.confirm) return toast.error('Passwords do not match');
    setLoading(true);
    try { await signup({ name:f.name, email:f.email, password:f.password }); toast.success('Account created'); nav('/'); }
    catch (err) { toast.error(err.response?.data?.message || 'Signup failed'); }
    finally { setLoading(false); }
  };
  return (
    <div className="min-h-screen grid place-items-center bg-gradient-to-br from-brand-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-4">
      <form onSubmit={submit} className="card w-full max-w-md space-y-4">
        <h1 className="text-2xl font-bold">Create account</h1>
        <input className="input" placeholder="Full name" required value={f.name} onChange={e=>setF({...f,name:e.target.value})} />
        <input className="input" type="email" placeholder="Email" required value={f.email} onChange={e=>setF({...f,email:e.target.value})} />
        <input className="input" type="password" placeholder="Password (min 6)" required minLength={6} value={f.password} onChange={e=>setF({...f,password:e.target.value})} />
        <input className="input" type="password" placeholder="Confirm password" required value={f.confirm} onChange={e=>setF({...f,confirm:e.target.value})} />
        <button disabled={loading} className="btn-primary w-full justify-center">{loading?'Creating...':'Sign up'}</button>
        <p className="text-sm text-center">Have an account? <Link to="/login" className="text-brand-600">Sign in</Link></p>
      </form>
    </div>
  );
}
