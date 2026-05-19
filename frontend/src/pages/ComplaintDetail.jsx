import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../services/api.js';
import StatusBadge from '../components/StatusBadge.jsx';
import PriorityBadge from '../components/PriorityBadge.jsx';
import { Sparkles, Building2, MessageSquare, FileDigit } from 'lucide-react';

const STATUSES = ['Pending','In Progress','Resolved','Rejected'];

export default function ComplaintDetail() {
  const { id } = useParams();
  const [c, setC] = useState(null);
  useEffect(() => { api.get('/complaints/' + id).then(r => setC(r.data)); }, [id]);
  const update = async (status) => {
    try { const { data } = await api.put('/complaints/' + id, { status }); setC(data); toast.success('Status updated'); }
    catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
  };
  if (!c) return <div>Loading...</div>;
  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      <div className="card">
        <div className="flex justify-between items-start gap-3">
          <div>
            <h2 className="text-xl font-bold">{c.title}</h2>
            <p className="text-sm text-slate-500">{c.name} · {c.email} · {new Date(c.createdAt).toLocaleString()}</p>
          </div>
          <StatusBadge status={c.status} />
        </div>
        <p className="mt-4">{c.description}</p>
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          <span className="badge bg-slate-100 text-slate-700">{c.category}</span>
          <span className="badge bg-slate-100 text-slate-700">{c.location}</span>
          <PriorityBadge priority={c.aiPriority} />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {STATUSES.map(s => (
            <button key={s} onClick={()=>update(s)} className={`btn ${c.status===s?'bg-brand-600 text-white':'btn-ghost'}`}>{s}</button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="card">
          <div className="flex items-center gap-2 mb-2"><Sparkles className="text-brand-600" size={18} /><h3 className="font-semibold">AI Priority</h3></div>
          <p className="text-2xl font-bold">{c.aiPriority || '—'}</p>
        </div>
        <div className="card">
          <div className="flex items-center gap-2 mb-2"><Building2 className="text-indigo-600" size={18} /><h3 className="font-semibold">Suggested Department</h3></div>
          <p className="text-lg">{c.aiDepartment || '—'}</p>
        </div>
        <div className="card md:col-span-2">
          <div className="flex items-center gap-2 mb-2"><FileDigit className="text-emerald-600" size={18} /><h3 className="font-semibold">AI Summary</h3></div>
          <p className="text-sm text-slate-600 dark:text-slate-300">{c.aiSummary || '—'}</p>
        </div>
        <div className="card md:col-span-2">
          <div className="flex items-center gap-2 mb-2"><MessageSquare className="text-amber-600" size={18} /><h3 className="font-semibold">AI Auto-Response</h3></div>
          <p className="text-sm">{c.aiResponse || '—'}</p>
        </div>
      </div>
    </div>
  );
}
