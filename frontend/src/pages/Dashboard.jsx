import { useEffect, useState } from 'react';
import api from '../services/api.js';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { FileText, Clock, CheckCircle2, AlertTriangle } from 'lucide-react';

const COLORS = ['#3b82f6','#f59e0b','#10b981','#ef4444','#8b5cf6','#06b6d4'];

export default function Dashboard() {
  const [s, setS] = useState(null);
  useEffect(() => { api.get('/complaints/stats').then(r => setS(r.data)).catch(()=>{}); }, []);
  if (!s) return <div>Loading...</div>;
  const cards = [
    { label: 'Total', value: s.total, icon: FileText, color: 'text-brand-600' },
    { label: 'Pending', value: s.pending, icon: Clock, color: 'text-amber-600' },
    { label: 'Resolved', value: s.resolved, icon: CheckCircle2, color: 'text-green-600' },
    { label: 'High Priority', value: s.high, icon: AlertTriangle, color: 'text-red-600' }
  ];
  const statusData = [
    { name: 'Pending', value: s.pending }, { name: 'In Progress', value: s.inProgress },
    { name: 'Resolved', value: s.resolved }, { name: 'Rejected', value: s.rejected }
  ];
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map(c => (
          <div key={c.label} className="card flex items-center gap-4">
            <c.icon className={c.color} size={32} />
            <div><div className="text-2xl font-bold">{c.value}</div><div className="text-sm text-slate-500">{c.label}</div></div>
          </div>
        ))}
      </div>
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="card">
          <h3 className="font-semibold mb-3">Complaints by Category</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={s.byCategory.map(c => ({ name: c._id, count: c.count }))}>
              <XAxis dataKey="name" /><YAxis /><Tooltip />
              <Bar dataKey="count" fill="#3b82f6" radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-3">Status Distribution</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={statusData} dataKey="value" nameKey="name" outerRadius={90} label>
                {statusData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Legend /><Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
