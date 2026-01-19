import { useEffect, useState } from "react";
import Link from "next/link";

export default function Audit() {
  const [audits, setAudits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);
  const [showPdf, setShowPdf] = useState(false);
  const [expandedDiscrepancies, setExpandedDiscrepancies] = useState<Set<string>>(new Set());

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const res = await fetch("/api/audit");
        const data = await res.json();
        setAudits(data.audits || []);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  // Prevent body scrolling when modal is open
  useEffect(() => {
    if (showPdf) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [showPdf]);

  const handleViewInvoice = (invoice: any) => {
    setSelectedInvoice(invoice);
    setShowPdf(true);
  };

  const getSeverityBadge = (severity: string) => {
    const styles: Record<string, string> = {
      high: "bg-red-100 text-red-700 border-red-200",
      medium: "bg-orange-100 text-orange-700 border-orange-200",
      low: "bg-yellow-100 text-yellow-700 border-yellow-200",
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${styles[severity] || styles.medium}`}>
        {severity.toUpperCase()}
      </span>
    );
  };

  const getDiscrepancyTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      rate_mismatch: "Rate Mismatch",
      payment_term_violation: "Payment Term Violation",
      reporting_discrepancy: "Reporting Discrepancy",
      material_cost_discrepancy: "Material Cost Discrepancy",
    };
    return labels[type] || type;
  };

  if (loading) {
    return (
      <div className="min-h-screen p-8 bg-gradient-to-br from-slate-50 to-blue-50/30">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-12 text-center">
            <div className="inline-block w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-slate-600">Loading audit results...</p>
          </div>
        </div>
      </div>
    );
  }

  const getDiscrepancyTagColor = (type: string) => {
    const colors: Record<string, string> = {
      rate_mismatch: "bg-red-100 text-red-700 border-red-300",
      payment_term_violation: "bg-orange-100 text-orange-700 border-orange-300",
      reporting_discrepancy: "bg-yellow-100 text-yellow-700 border-yellow-300",
      material_cost_discrepancy: "bg-purple-100 text-purple-700 border-purple-300",
    };
    return colors[type] || "bg-slate-100 text-slate-700 border-slate-300";
  };

  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-slate-50 to-blue-50/30">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-800 mb-2">Invoice Audit</h1>
            <p className="text-slate-600">Review all invoices and discrepancies against contract terms</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium border border-red-200">
                FLAGGED
              </span>
              <span className="text-sm text-slate-600">
                {audits.filter((a: any) => a.hasDiscrepancies).length}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium border border-green-200">
                COMPLIANT
              </span>
              <span className="text-sm text-slate-600">
                {audits.filter((a: any) => !a.hasDiscrepancies).length}
              </span>
            </div>
          </div>
        </div>

        {audits.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-12 text-center">
            <p className="text-slate-600 mb-4">No invoices found.</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                      Invoice Number
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                      Amount
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                      Contract
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                      Discrepancies
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {audits.map((auditResult: any) => {
                    const invoice = auditResult.invoice;
                    const audit = auditResult.audit;
                    const discrepancies = audit?.discrepancies || [];
                    
                    return (
                      <tr
                        key={invoice.invoice_id}
                        className={`hover:bg-slate-50 transition-colors ${auditResult.hasDiscrepancies ? 'cursor-pointer' : ''}`}
                        onClick={() => {
                          if (!auditResult.hasDiscrepancies) return;
                          const key = `${invoice.invoice_id}-details`;
                          if (expandedDiscrepancies.has(key)) {
                            const newExpanded = new Set(expandedDiscrepancies);
                            newExpanded.delete(key);
                            setExpandedDiscrepancies(newExpanded);
                          } else {
                            const newExpanded = new Set(expandedDiscrepancies);
                            newExpanded.add(key);
                            setExpandedDiscrepancies(newExpanded);
                          }
                        }}
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-slate-900">
                              {invoice.invoice_number}
                            </span>
                            {auditResult.hasDiscrepancies ? (
                              <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium border border-red-200">
                                FLAGGED
                              </span>
                            ) : (
                              <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium border border-green-200">
                                COMPLIANT
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                          {new Date(invoice.invoice_date).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                          ${invoice.amount.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                          {invoice.contract_number}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-wrap gap-2">
                            {discrepancies.length > 0 ? (
                              discrepancies.map((disc: any, index: number) => (
                                <span
                                  key={index}
                                  className={`px-2 py-1 rounded-full text-xs font-medium border ${getDiscrepancyTagColor(disc.type)}`}
                                  title={disc.description}
                                >
                                  {getDiscrepancyTypeLabel(disc.type)}
                                </span>
                              ))
                            ) : (
                              <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium border border-green-200">
                                ✓ Compliant
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleViewInvoice(invoice);
                            }}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                          >
                            View Invoice
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                  {/* Expandable Details Row */}
                  {audits.map((auditResult: any) => {
                    const invoice = auditResult.invoice;
                    const audit = auditResult.audit;
                    const key = `${invoice.invoice_id}-details`;
                    const isExpanded = expandedDiscrepancies.has(key);
                    
                    if (!isExpanded || !audit?.discrepancies) return null;
                    
                    return (
                      <tr key={`${invoice.invoice_id}-details`} className="bg-slate-50">
                        <td colSpan={6} className="px-6 py-6">
                          <div className="space-y-4">
                            <h4 className="text-lg font-semibold text-slate-800 mb-4">
                              Discrepancy Details
                            </h4>
                            <div className="space-y-3">
                              {audit.discrepancies.map((disc: any, index: number) => (
                                <div
                                  key={index}
                                  className="bg-white border border-slate-200 rounded-lg p-4"
                                >
                                  <div className="flex items-center gap-3 mb-3">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getDiscrepancyTagColor(disc.type)}`}>
                                      {getDiscrepancyTypeLabel(disc.type)}
                                    </span>
                                    {getSeverityBadge(disc.severity)}
                                  </div>
                                  <p className="text-sm text-slate-700 mb-3">{disc.description}</p>
                                  
                                  {/* Contract Term Comparison */}
                                  <div className="grid md:grid-cols-2 gap-4 mb-3">
                                    <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                                      <h5 className="font-semibold text-red-800 text-xs mb-1">Invoice Value</h5>
                                      <p className="text-red-700 font-medium text-sm">{disc.invoice_value}</p>
                                    </div>
                                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                                      <h5 className="font-semibold text-green-800 text-xs mb-1">Contract Term</h5>
                                      <p className="text-green-700 font-medium text-sm">{disc.contract_term}</p>
                                    </div>
                                  </div>
                                  
                                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                                    <div className="grid grid-cols-2 gap-3 text-xs">
                                      <div>
                                        <span className="font-medium text-slate-700">Difference:</span>
                                        <p className="text-slate-800">{disc.difference}</p>
                                      </div>
                                      <div>
                                        <span className="font-medium text-slate-700">Impact:</span>
                                        <p className="text-slate-800">{disc.impact}</p>
                                      </div>
                                      <div className="col-span-2">
                                        <span className="font-medium text-slate-700">Contract Section:</span>
                                        <p className="text-slate-800">{disc.contract_section}</p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* PDF Viewer Modal */}
        {showPdf && selectedInvoice && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-[9999] flex items-center justify-center p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setShowPdf(false);
                setSelectedInvoice(null);
              }
            }}
          >
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] flex flex-col">
              <div className="flex items-center justify-between p-4 border-b border-slate-200">
                <h3 className="text-xl font-semibold text-slate-800">
                  {selectedInvoice.invoice_number || "Invoice Preview"}
                </h3>
                <button
                  onClick={() => {
                    setShowPdf(false);
                    setSelectedInvoice(null);
                  }}
                  className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
                  aria-label="Close"
                >
                  <svg
                    className="w-6 h-6 text-slate-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
              <div className="flex-1 overflow-auto p-4">
                {selectedInvoice.pdf_file ? (
                  <iframe
                    src={selectedInvoice.pdf_file}
                    className="w-full h-full min-h-[600px] border border-slate-300 rounded-lg"
                    title={`Invoice ${selectedInvoice.invoice_number}`}
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center h-full p-8">
                    <div className="text-center">
                      <p className="text-lg font-semibold text-slate-800 mb-2">
                        PDF File Not Available
                      </p>
                      <p className="text-sm text-slate-600">
                        The invoice PDF file path is missing or invalid.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

