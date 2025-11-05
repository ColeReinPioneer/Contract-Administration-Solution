import { useEffect, useState } from "react";
import Link from "next/link";

export default function Dashboard() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ category: "", compliance: "", openActions: "", owner: "" });

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const qs = new URLSearchParams(Object.entries(filters).filter(([_,v]) => v));
        const res = await fetch("/api/items" + (qs.size ? `?${qs}` : ""));
        const data = await res.json();
        setItems(data.items);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [filters]);

  const getComplianceBadge = (status: string) => {
    const styles = {
      "Compliant": "bg-green-100 text-green-700 border-green-200",
      "At Risk": "bg-yellow-100 text-yellow-700 border-yellow-200",
      "Non-Compliant": "bg-red-100 text-red-700 border-red-200",
      "Unknown": "bg-gray-100 text-gray-700 border-gray-200",
    };
    return styles[status as keyof typeof styles] || styles["Unknown"];
  };

  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-slate-50 to-blue-50/30">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-800 mb-2">Contract Administration Tracker</h1>
            <p className="text-slate-600">Manage and monitor contract obligations</p>
          </div>
          <div className="flex gap-3">
            <Link href="/upload" className="px-4 py-2 text-slate-600 hover:text-slate-800 font-medium">
              Upload
            </Link>
            <Link href="/chat" className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-xl shadow-lg hover:shadow-xl transition-all">
              Chat →
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6">
          <div className="grid sm:grid-cols-4 gap-4">
            <select
              className="px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
              value={filters.category}
              onChange={e=>setFilters(s=>({...s, category:e.target.value}))}
            >
              <option value="">All Categories</option>
              <option>Financial</option>
              <option>Scope</option>
              <option>Schedule</option>
              <option>Compliance</option>
            </select>
            <select
              className="px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
              value={filters.compliance}
              onChange={e=>setFilters(s=>({...s, compliance:e.target.value}))}
            >
              <option value="">All Compliance</option>
              <option>Compliant</option>
              <option>At Risk</option>
              <option>Non-Compliant</option>
              <option>Unknown</option>
            </select>
            <select
              className="px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
              value={filters.openActions}
              onChange={e=>setFilters(s=>({...s, openActions:e.target.value}))}
            >
              <option value="">All Actions</option>
              <option value="true">Open Actions</option>
              <option value="false">No Open Actions</option>
            </select>
            <input
              className="px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-slate-400"
              placeholder="Search owner..."
              value={filters.owner}
              onChange={e=>setFilters(s=>({...s, owner:e.target.value}))}
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          {loading ? (
            <div className="p-12 text-center">
              <div className="inline-block w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              <p className="mt-4 text-slate-600">Loading items...</p>
            </div>
          ) : items.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-slate-600">No items found matching your filters.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-gradient-to-r from-slate-50 to-blue-50/50 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Ref</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Section</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Title</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Topic</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Category</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Frequency</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Deliverable</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Owners</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Compliance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {items.map((r,i)=>(
                    <tr key={i} className="hover:bg-blue-50/30 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="font-semibold text-slate-900">{r.ca_tracker_ref}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-slate-700">{r.agreement_section}</td>
                      <td className="px-6 py-4 text-slate-900 font-medium">{r.section_title}</td>
                      <td className="px-6 py-4 text-slate-700">{r.topic}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">{r.category}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-slate-700">{r.frequency}</td>
                      <td className="px-6 py-4 text-slate-700 max-w-xs truncate">{r.deliverable}</td>
                      <td className="px-6 py-4 text-slate-700 text-sm max-w-xs truncate">
                        {[...(r.raci_responsible||[]), ...(r.raci_accountable||[])].join(", ")}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {r.open_actions ? (
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-700 border border-orange-200">
                            Open
                          </span>
                        ) : (
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200">
                            Closed
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getComplianceBadge(r.compliance_tracking)}`}>
                          {r.compliance_tracking}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
