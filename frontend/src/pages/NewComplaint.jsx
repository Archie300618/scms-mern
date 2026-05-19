import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';

const CATEGORIES = ['Water Supply','Electricity','Sanitation','Roads','Public Safety','Other'];

export default function NewComplaint() {
  const { user } = useAuth();
  const nav = useNavigate();
  const [f, setF] = useState({ name:user?.name||'', email:user?.email||'', title:'', description:'', category:'Water Supply', location:'' });
  const [loading, setLoading] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setLoading(true);
    try { const { data } = await api.post('/complaints', f); toast.success('Complaint submitted'); nav('/complaints/' + data._id); }
    catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
    finally { setLoading(false); }
  };
  return (
    <form onSubmit={submit} className="card max-w-2xl mx-auto space-y-4">
      <h2 className="text-xl font-bold">File a Complaint</h2>
      <div className="grid sm:grid-cols-2 gap-3">
        <input className="input" placeholder="Your name" required value={f.name} onChange={e=>setF({...f,name:e.target.value})} />
        <input className="input" type="email" placeholder="Email" required value={f.email} onChange={e=>setF({...f,email:e.target.value})} />
      </div>
      <input className="input" placeholder="Complaint title" required value={f.title} onChange={e=>setF({...f,title:e.target.value})} />
      <textarea className="input min-h-[120px]" placeholder="Describe the issue..." required value={f.description} onChange={e=>setF({...f,description:e.target.value})} />
      <div className="grid sm:grid-cols-2 gap-3">
        <select className="input" value={f.category} onChange={e=>setF({...f,category:e.target.value})}>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
        <input className="input" placeholder="Location" required value={f.location} onChange={e=>setF({...f,location:e.target.value})} />
      </div>
      <button disabled={loading} className="btn-primary">{loading?'Analyzing with AI...':'Submit Complaint'}</button>
    </form>
  );
}
