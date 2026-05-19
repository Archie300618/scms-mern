const map = {
  'Pending': 'bg-amber-100 text-amber-800',
  'In Progress': 'bg-blue-100 text-blue-800',
  'Resolved': 'bg-green-100 text-green-800',
  'Rejected': 'bg-red-100 text-red-800'
};
export default function StatusBadge({ status }) {
  return <span className={`badge ${map[status] || 'bg-slate-100 text-slate-700'}`}>{status}</span>;
}
