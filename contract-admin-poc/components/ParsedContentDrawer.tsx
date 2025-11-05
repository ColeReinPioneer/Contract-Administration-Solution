import React from "react";

interface ParsedContentDrawerProps {
  item: any;
  isOpen: boolean;
  onClose: () => void;
}

export default function ParsedContentDrawer({ item, isOpen, onClose }: ParsedContentDrawerProps) {
  if (!isOpen || !item) return null;

  const parsedContent = item.parsed_content || {};

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end">
      <div className="bg-white w-full max-h-[80vh] overflow-y-auto rounded-t-2xl">
        <div className="sticky top-0 bg-white border-b border-slate-200 p-6 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">{item.section_title}</h2>
            <p className="text-slate-600 mt-1">CA Tracker Ref #{item.ca_tracker_ref} • {item.agreement_section}</p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Extracted Text */}
          {parsedContent.extracted_text && (
            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-3 flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Extracted Text
              </h3>
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                <p className="text-slate-700 whitespace-pre-wrap leading-relaxed">{parsedContent.extracted_text}</p>
              </div>
            </div>
          )}

          {/* Key Terms */}
          {parsedContent.key_terms && parsedContent.key_terms.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-3">Key Terms</h3>
              <div className="flex flex-wrap gap-2">
                {parsedContent.key_terms.map((term: string, i: number) => (
                  <span key={i} className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium">
                    {term}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Dates Extracted */}
          {parsedContent.dates_extracted && parsedContent.dates_extracted.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-3">Dates</h3>
              <div className="flex flex-wrap gap-2">
                {parsedContent.dates_extracted.map((date: string, i: number) => (
                  <span key={i} className="px-3 py-1.5 bg-purple-100 text-purple-700 rounded-lg text-sm font-medium">
                    {date}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Amounts */}
          {parsedContent.amounts && parsedContent.amounts.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-3">Amounts</h3>
              <div className="flex flex-wrap gap-2">
                {parsedContent.amounts.map((amount: string, i: number) => (
                  <span key={i} className="px-3 py-1.5 bg-green-100 text-green-700 rounded-lg text-sm font-medium">
                    {amount}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Conditions */}
          {parsedContent.conditions && parsedContent.conditions.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-3">Conditions</h3>
              <ul className="space-y-2">
                {parsedContent.conditions.map((condition: string, i: number) => (
                  <li key={i} className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-slate-700">{condition}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Reporting Contents */}
          {parsedContent.report_contents && parsedContent.report_contents.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-3">Report Contents</h3>
              <ul className="space-y-2">
                {parsedContent.report_contents.map((content: string, i: number) => (
                  <li key={i} className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span className="text-slate-700">{content}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Materials Covered */}
          {parsedContent.materials_covered && parsedContent.materials_covered.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-3">Materials Covered</h3>
              <ul className="space-y-2">
                {parsedContent.materials_covered.map((material: string, i: number) => (
                  <li key={i} className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                    <span className="text-slate-700">{material}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Source Information */}
          <div className="border-t border-slate-200 pt-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-3">Source Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-slate-500 mb-1">Section Locator</p>
                <p className="font-medium text-slate-800">{item.source?.section_locator || "—"}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-1">Page Reference</p>
                <p className="font-medium text-slate-800">
                  {item.source?.page_refs?.[0]?.page ? `Page ${item.source.page_refs[0].page}` : "—"}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-1">Confidence Score</p>
                <p className="font-medium text-slate-800">
                  {item.source?.confidence?.overall_confidence
                    ? `${Math.round(item.source.confidence.overall_confidence * 100)}%`
                    : "—"}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-1">Contract ID</p>
                <p className="font-medium text-slate-800">{item.source?.contract_id || "—"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

