import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import dynamic from "next/dynamic";
import ParsedContentDrawer from "@/components/ParsedContentDrawer";

// Dynamically import PDF viewer to avoid SSR issues
const PdfViewer = dynamic(() => import("@/components/PdfViewer"), { ssr: false });

export default function ContractDetail() {
  const router = useRouter();
  const { contractId } = router.query;
  const [contract, setContract] = useState<any>(null);
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ category: "", compliance: "", openActions: "", owner: "" });
  const [pdfPage, setPdfPage] = useState(1);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [showParsedContent, setShowParsedContent] = useState(false);
  const [splitView, setSplitView] = useState(true);

  useEffect(() => {
    if (!contractId) return;

    async function load() {
      setLoading(true);
      try {
        const qs = new URLSearchParams(Object.entries(filters).filter(([_, v]) => v));
        const res = await fetch(`/api/contract/${contractId}${qs.size ? `?${qs}` : ""}`);
        const data = await res.json();
        setContract(data.contract);
        setItems(data.items);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [contractId, filters]);

  const handleRowClick = (item: any) => {
    // Jump to the page reference in the PDF
    const pageRef = item.source?.page_refs?.[0]?.page;
    if (pageRef) {
      setPdfPage(pageRef);
      setSelectedItem(item);
      // Ensure PDF viewer is visible
      setSplitView(true);
    }
  };

  const handleViewParsedContent = (item: any, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedItem(item);
    setShowParsedContent(true);
  };

  const getComplianceBadge = (status: string) => {
    const styles = {
      "Compliant": "bg-green-100 text-green-700 border-green-200",
      "At Risk": "bg-yellow-100 text-yellow-700 border-yellow-200",
      "Non-Compliant": "bg-red-100 text-red-700 border-red-200",
      "Unknown": "bg-gray-100 text-gray-700 border-gray-200",
      "Upcoming": "bg-blue-100 text-blue-700 border-blue-200",
      "Not Applicable at this time": "bg-slate-100 text-slate-700 border-slate-200",
    };
    return styles[status as keyof typeof styles] || styles["Unknown"];
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-slate-600">Loading contract details...</p>
        </div>
      </div>
    );
  }

  if (!contract) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-600 mb-4">Contract not found</p>
          <Link href="/contracts" className="text-blue-600 hover:text-blue-700 font-medium">
            ← Back to Contracts
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-[1800px] mx-auto px-8 py-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <Link href="/contracts" className="text-blue-600 hover:text-blue-700 font-medium mb-2 inline-flex items-center">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Contracts
              </Link>
              <h1 className="text-3xl font-bold text-slate-800 mb-2">{contract.contract_name}</h1>
              <p className="text-slate-600">{contract.contract_number} • {contract.client} / {contract.contractor}</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setSplitView(!splitView)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl font-medium transition-colors"
              >
                {splitView ? "Hide PDF" : "Show PDF"}
              </button>
              <Link href="/chat" className="px-4 py-2 text-slate-600 hover:text-slate-800 font-medium">
                Chat
              </Link>
              <Link href="/upload" className="px-4 py-2 text-slate-600 hover:text-slate-800 font-medium">
                Upload
              </Link>
            </div>
          </div>

          {/* Filters */}
          <div className="grid sm:grid-cols-4 gap-4">
            <select
              className="px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
              value={filters.category}
              onChange={e => setFilters(s => ({ ...s, category: e.target.value }))}
            >
              <option value="">All Categories</option>
              <option>Financial</option>
              <option>Scope</option>
              <option>Reporting</option>
              <option>Cost Controls - FATC</option>
              <option>Schedule</option>
              <option>Compliance</option>
            </select>
            <select
              className="px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
              value={filters.compliance}
              onChange={e => setFilters(s => ({ ...s, compliance: e.target.value }))}
            >
              <option value="">All Compliance</option>
              <option>Compliant</option>
              <option>At Risk</option>
              <option>Non-Compliant</option>
              <option>Unknown</option>
              <option>Upcoming</option>
              <option>Not Applicable at this time</option>
            </select>
            <select
              className="px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
              value={filters.openActions}
              onChange={e => setFilters(s => ({ ...s, openActions: e.target.value }))}
            >
              <option value="">All Actions</option>
              <option value="true">Open Actions</option>
              <option value="false">No Open Actions</option>
            </select>
            <input
              className="px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-slate-400"
              placeholder="Search owner..."
              value={filters.owner}
              onChange={e => setFilters(s => ({ ...s, owner: e.target.value }))}
            />
          </div>
        </div>
      </div>

      {/* Split View: PDF and Table */}
      <div className="flex h-[calc(100vh-280px)]">
        {/* PDF Viewer - Only shown when splitView is true */}
        {splitView && (
          <div className="w-1/2 border-r border-slate-200 bg-white flex-shrink-0">
            <PdfViewer 
              file={contract.pdf_file || "/samples/contract-001.pdf"} 
              currentPage={pdfPage} 
              onPageChange={setPdfPage} 
            />
          </div>
        )}

        {/* CA Tracker Table - Always visible, expands to full width when PDF is hidden */}
        <div className={`bg-white overflow-auto ${splitView ? "w-1/2 flex-shrink-0" : "w-full"}`}>
          <div className="p-6 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-blue-50/50 sticky top-0 z-10">
            <h2 className="text-2xl font-bold text-slate-800">CA Tracker</h2>
            <p className="text-slate-600 text-sm mt-1">Showing {items.length} of {contract.total_items} items • Click a row to jump to that page in the PDF</p>
          </div>

          {items.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-slate-600">No items found matching your filters.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50 sticky top-[88px] z-10">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider sticky left-0 bg-slate-50 z-20 border-r border-slate-200">CA Tracker Ref #</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Agrmt Section</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider min-w-[200px]">Section Title</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Agrmt / Exhibit Ref #</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Topic</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider min-w-[300px]">Duties / Responsibilities</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Supporting document(s)</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Category</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Frequency</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Deliverable</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider min-w-[400px]">Actions / Notes</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Open Actions?</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">QISG Owner(s)</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Xcel Owner(s)</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Responsible</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Accountable</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Consult</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Inform</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Compliance Tracking</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-100">
                  {items.map((r, i) => (
                    <tr
                      key={i}
                      onClick={() => handleRowClick(r)}
                      className="hover:bg-blue-50/30 transition-colors cursor-pointer group"
                    >
                      <td className="px-4 py-4 whitespace-nowrap font-semibold text-slate-900 sticky left-0 bg-white group-hover:bg-blue-50/30 z-10 border-r border-slate-200">
                        <div className="flex items-center gap-2">
                          <span>{r.ca_tracker_ref}</span>
                          {r.parsed_content && (
                            <button
                              onClick={(e) => handleViewParsedContent(r, e)}
                              className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-100 rounded"
                              title="View parsed content"
                            >
                              <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            </button>
                          )}
                          {r.source?.page_refs?.[0]?.page && (
                            <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                              p.{r.source.page_refs[0].page}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-slate-700">{r.agreement_section}</td>
                      <td className="px-4 py-4 text-slate-900 font-medium">{r.section_title}</td>
                      <td className="px-4 py-4 whitespace-nowrap text-slate-700">{r.agreement_or_exhibit_ref}</td>
                      <td className="px-4 py-4 text-slate-700">{r.topic}</td>
                      <td className="px-4 py-4 text-slate-700 text-sm max-w-md">{r.duties_responsibilities}</td>
                      <td className="px-4 py-4 text-slate-700 text-sm">
                        {Array.isArray(r.supporting_documents) ? r.supporting_documents.join(", ") : r.supporting_documents || "NA"}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">{r.category}</span>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-slate-700">{r.frequency}</td>
                      <td className="px-4 py-4 text-slate-700 text-sm">{r.deliverable}</td>
                      <td className="px-4 py-4 text-slate-700 text-sm max-w-md whitespace-pre-wrap">{r.actions_notes}</td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        {r.open_actions ? (
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-700 border border-orange-200">
                            Yes
                          </span>
                        ) : (
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200">
                            No
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-4 text-slate-700 text-sm">{Array.isArray(r.qisg_owners) ? r.qisg_owners.join(", ") : r.qisg_owners || "—"}</td>
                      <td className="px-4 py-4 text-slate-700 text-sm">{Array.isArray(r.xcel_owners) ? r.xcel_owners.join(", ") : r.xcel_owners || "—"}</td>
                      <td className="px-4 py-4 text-slate-700 text-sm">{Array.isArray(r.raci_responsible) ? r.raci_responsible.join(", ") : r.raci_responsible || "—"}</td>
                      <td className="px-4 py-4 text-slate-700 text-sm">{Array.isArray(r.raci_accountable) ? r.raci_accountable.join(", ") : r.raci_accountable || "—"}</td>
                      <td className="px-4 py-4 text-slate-700 text-sm">{Array.isArray(r.raci_consult) && r.raci_consult.length > 0 ? r.raci_consult.join(", ") : "NA"}</td>
                      <td className="px-4 py-4 text-slate-700 text-sm">{Array.isArray(r.raci_inform) ? r.raci_inform.join(", ") : r.raci_inform || "—"}</td>
                      <td className="px-4 py-4 whitespace-nowrap">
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

      {/* Parsed Content Drawer */}
      {selectedItem && (
        <ParsedContentDrawer
          item={selectedItem}
          isOpen={showParsedContent}
          onClose={() => setShowParsedContent(false)}
        />
      )}
    </div>
  );
}
