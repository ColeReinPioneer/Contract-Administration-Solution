import { useEffect, useState } from "react";
import Link from "next/link";

export default function Contracts() {
  const [contracts, setContracts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const res = await fetch("/api/contracts");
        const data = await res.json();
        setContracts(data.contracts);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const getStatusBadge = (flagged: number) => {
    if (flagged === 0) {
      return <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 border border-green-200">All Clear</span>;
    }
    return <span className="px-3 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-700 border border-orange-200">{flagged} Flagged</span>;
  };

  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-slate-50 to-blue-50/30">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-800 mb-2">Contracts</h1>
            <p className="text-slate-600">Select a contract to view its administration tracker</p>
          </div>
          <div className="flex gap-3">
            <Link href="/upload" className="px-4 py-2 text-slate-600 hover:text-slate-800 font-medium">
              Upload
            </Link>
            <Link href="/chat" className="px-4 py-2 text-slate-600 hover:text-slate-800 font-medium">
              Chat
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-12 text-center">
            <div className="inline-block w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-slate-600">Loading contracts...</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {contracts.map((contract) => (
              <Link key={contract.contract_id} href={`/contract/${contract.contract_id}`}>
                <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200 hover:border-blue-300 hover:-translate-y-1 cursor-pointer p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-slate-800 mb-1 group-hover:text-blue-600 transition-colors">
                        {contract.contract_name}
                      </h3>
                      <p className="text-sm text-slate-500 mb-2">{contract.contract_number}</p>
                      <div className="flex items-center gap-4 text-sm text-slate-600">
                        <span><strong>Client:</strong> {contract.client}</span>
                        <span><strong>Contractor:</strong> {contract.contractor}</span>
                      </div>
                    </div>
                    {getStatusBadge(contract.flagged_items)}
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-6 text-sm text-slate-600">
                      <div>
                        <span className="font-semibold text-slate-800">{contract.total_items}</span> Items
                      </div>
                      <div>
                        Effective: <span className="font-medium">{new Date(contract.effective_date).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex items-center text-blue-600 group-hover:text-blue-700 font-medium">
                      View Details
                      <svg className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {!loading && contracts.length === 0 && (
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-12 text-center">
            <p className="text-slate-600 mb-4">No contracts found.</p>
            <Link href="/upload" className="text-blue-600 hover:text-blue-700 font-medium">
              Upload your first contract →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

