import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api.js';
import StatusBadge from '../components/StatusBadge.jsx';
import PriorityBadge from '../components/PriorityBadge.jsx';
import { Search } from 'lucide-react';

const CATS = ['','Water Supply','Electricity','Sanitation','Roads','Public Safety','Other'];
const STATUSES = ['','Pending','In Progress','Resolved','Rejected'];

export default function Complaints() {
  const [data, setData] = useState({ items: [], pages: 1, total: 0 });
  const [q, setQ] = useState({ category:'', status:'', page:1, location:'' });

  const load = async () => {
    if (q.location) {
      const { data } = await api.get('/complaints/search', { params: { location: q.location } });
      setData({ items: data, pages: 1, total: data.length });
    } else {
      const { data } = await api.get('/complaints', { params: { category:q.category, status:q.status, page:q.page, limit:10 } });
      setData(data);
    }
  };
  useEffect(() => { load(); /* eslint-disable-next-line */ }, [q.category, q.status, q.page, q.location]);

  return (
    <div className="space-y-4">
      <div className="card flex flex-wrap gap-3 items-end">
        <div className="flex-1 min-w-[200px]">
          <label className="text-xs text-slate-500">Search by location</label>
          <div className="relative"><Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
            <input className="input pl-9" placeholder="Ghaziabad..." value={q.location} onChange={e=>setQ({...q,location:e.target.value,page:1})} />
          </div>
        </div>
        <div><label className="text-xs text-slate-500">Category</label>
          <select className="input" value={q.category} onChange={e=>setQ({...q,category:e.target.value,page:1})}>{CATS.map(c=><option key={c} value={c}>{c||'All'}</option>)}</select>
        </div>
        <div><label className="text-xs text-slate-500">Status</label>
          <select className="input" value={q.status} onChange={e=>setQ({...q,status:e.target.value,page:1})}>{STATUSES.map(s=><option key={s} value={s}>{s||'All'}</option>)}</select>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {data.items.map(c => (
          <Link to={`/complaints/${c._id}`} key={c._id} className="card hover:shadow-md transition">
            <div className="flex justify-between items-start gap-3">
              <h3 className="font-semibold">{c.title}</h3>
              <StatusBadge status={c.status} />
            </div>
            <p className="text-sm text-slate-500 mt-1 line-clamp-2">{c.description}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              <span className="badge bg-slate-100 text-slate-700">{c.category}</span>
              <span className="badge bg-slate-100 text-slate-700">{c.location}</span>
              <PriorityBadge priority={c.aiPriority} />
              {c.aiDepartment && <span className="badge bg-indigo-100 text-indigo-800">{c.aiDepartment}</span>}
            </div>
            <div className="text-xs text-slate-400 mt-2">{new Date(c.createdAt).toLocaleString()}</div>
          </Link>
        ))}
        {data.items.length === 0 && <div className="card col-span-2 text-center text-slate-500">No complaints found.</div>}
      </div>

      {data.pages > 1 && (
        <div className="flex justify-center gap-2">
          {Array.from({ length: data.pages }).map((_, i) => (
            <button key={i} onClick={()=>setQ({...q,page:i+1})} className={`btn ${q.page===i+1?'bg-brand-600 text-white':'btn-ghost'}`}>{i+1}</button>
          ))}
        </div>
      )}
    </div>
  );
}
