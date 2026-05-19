const map = { Low:'bg-slate-100 text-slate-700', Medium:'bg-yellow-100 text-yellow-800', High:'bg-orange-100 text-orange-800', Critical:'bg-red-100 text-red-800' };
export default function PriorityBadge({ priority }) {
  if (!priority) return null;
  return <span className={`badge ${map[priority] || 'bg-slate-100 text-slate-700'}`}>AI: {priority}</span>;
}
