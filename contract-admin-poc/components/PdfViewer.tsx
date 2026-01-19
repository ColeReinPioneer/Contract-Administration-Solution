import { useState, useEffect, Component, ErrorInfo, ReactNode } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

// Set up PDF.js worker - use local worker file from public directory
// This is more reliable than CDN and avoids CORS/fetch issues
if (typeof window !== "undefined") {
  // Use the local worker file from the public directory
  pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.js";
}

interface PdfViewerProps {
  file: string;
  currentPage: number;
  onPageChange?: (page: number) => void;
}

// Error Boundary to catch PDF loading errors
class PdfErrorBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; onError: () => void }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("PDF Error Boundary caught:", error, errorInfo);
    this.props.onError();
  }

  render() {
    if (this.state.hasError) {
      return null; // Let parent handle the error display
    }
    return this.props.children;
  }
}

// Placeholder PDF Component
function PlaceholderPdf({ contractName, totalPages }: { contractName: string; totalPages: number }) {
  const pageNumbers = Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1);
  
  return (
    <div className="flex flex-col items-center justify-center h-full p-8">
      <div className="bg-white rounded-lg shadow-2xl border border-slate-300 max-w-2xl w-full">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-t-lg">
          <h3 className="text-2xl font-bold">{contractName}</h3>
          <p className="text-blue-100 mt-1">Contract Document - Placeholder</p>
        </div>
        <div className="p-8 space-y-6">
          {pageNumbers.map((pageNum) => (
            <div key={pageNum} className="border-2 border-dashed border-slate-300 rounded-lg p-8 bg-slate-50">
              <div className="text-center space-y-4">
                <div className="text-4xl font-bold text-slate-400">Page {pageNum}</div>
                <div className="space-y-2 text-slate-600">
                  <p className="text-lg font-semibold">Sample Contract Content</p>
                  <p className="text-sm">This is a placeholder PDF viewer.</p>
                  <p className="text-sm">To view actual PDFs, place contract PDF files in:</p>
                  <code className="text-xs bg-slate-200 px-2 py-1 rounded">/public/samples/contract-{contractName.includes("Xcel") ? "001" : "002"}.pdf</code>
                </div>
                <div className="mt-6 space-y-1 text-left text-sm text-slate-500">
                  <p>• Contract terms and conditions would appear here</p>
                  <p>• Section references would link to this page</p>
                  <p>• Full contract text would be searchable</p>
                </div>
              </div>
            </div>
          ))}
          {totalPages > 5 && (
            <div className="text-center text-slate-500 text-sm">
              ... and {totalPages - 5} more pages
            </div>
          )}
        </div>
      </div>
      <div className="mt-4 text-center text-sm text-slate-600 bg-yellow-50 border border-yellow-200 rounded-lg p-4 max-w-2xl">
        <p className="font-semibold text-yellow-800 mb-1">⚠️ Placeholder PDF</p>
        <p>This is a demo placeholder. To view actual PDFs, add contract PDF files to <code className="bg-yellow-100 px-1 rounded">/public/samples/</code></p>
      </div>
    </div>
  );
}

export default function PdfViewer({ file, currentPage, onPageChange }: PdfViewerProps) {
  const [numPages, setNumPages] = useState<number | null>(null);
  const [page, setPage] = useState(currentPage);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [showPlaceholder, setShowPlaceholder] = useState(false);
  const [contractName, setContractName] = useState("Contract");
  const [errorMessage, setErrorMessage] = useState<string>("");

  useEffect(() => {
    setPage(currentPage);
  }, [currentPage]);

  // Extract contract name from file path
  useEffect(() => {
    if (file.includes("contract-001") || file.includes("Xcel Energy")) {
      setContractName("Xcel Energy - Transmission Construction");
    } else if (file.includes("contract-002") || file.includes("Pathway") || file.includes("QISG SOW")) {
      setContractName("Pathway Project - Substation Agreement");
    }
    // Reset states when file changes
    setLoading(true);
    setError(false);
    setShowPlaceholder(false);
    setNumPages(null);
  }, [file]);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
    setLoading(false);
    setError(false);
  }

  function onDocumentLoadError(error: Error) {
    console.error("Error loading PDF:", error);
    console.error("PDF file path:", file);
    setLoading(false);
    
    // Check if it's a 404 error (file not found)
    const errorMessage = error.message || "";
    const is404 = errorMessage.includes("404") || 
                  errorMessage.includes("Unexpected server response") ||
                  errorMessage.includes("Failed to fetch");
    
    if (is404) {
      // For 404 errors, show placeholder instead of error message
      setShowPlaceholder(true);
      setError(false);
      setNumPages(32); // Set default pages for placeholder
    } else {
      setShowPlaceholder(false);
      setError(true);
      setErrorMessage(errorMessage);
    }
  }

  function changePage(offset: number) {
    const newPage = page + offset;
    if (newPage >= 1 && newPage <= (numPages || 1)) {
      setPage(newPage);
      onPageChange?.(newPage);
    }
  }

  // Show error message if error occurred
  if (error) {
    return (
      <div className="flex flex-col h-full bg-slate-100">
        <div className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="px-4 py-1.5 text-sm font-medium text-red-700">
              Error Loading PDF
            </span>
          </div>
        </div>
        <div className="flex-1 overflow-auto p-8">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-2xl mx-auto">
            <h3 className="text-lg font-semibold text-red-800 mb-2">Failed to Load PDF</h3>
            <p className="text-red-700 mb-4">{errorMessage}</p>
            <p className="text-sm text-red-600 mb-2">PDF Path: <code className="bg-red-100 px-2 py-1 rounded">{file}</code></p>
            <p className="text-sm text-red-600">Please check that the PDF file exists at the specified path.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-slate-100">
      {/* PDF Controls */}
      <div className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => changePage(-1)}
            disabled={page <= 1}
            className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <span className="px-4 py-1.5 text-sm font-medium text-slate-700">
            Page {page} of {numPages || "—"}
          </span>
          <button
            onClick={() => changePage(1)}
            disabled={page >= (numPages || 1)}
            className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min="1"
            max={numPages || 1}
            value={page}
            onChange={(e) => {
              const newPage = parseInt(e.target.value);
              if (newPage >= 1 && newPage <= (numPages || 1)) {
                setPage(newPage);
                onPageChange?.(newPage);
              }
            }}
            className="w-20 px-2 py-1.5 border border-slate-300 rounded-lg text-sm text-center"
          />
          <span className="text-sm text-slate-500">Go to page</span>
        </div>
      </div>

      {/* PDF Display */}
      <div className="flex-1 overflow-auto p-4 flex items-center justify-center">
        {showPlaceholder ? (
          <div className="flex-1 overflow-auto">
            <PlaceholderPdf contractName={contractName} totalPages={numPages || 32} />
          </div>
        ) : (
          <PdfErrorBoundary
            onError={() => {
              setShowPlaceholder(true);
              setNumPages(32);
              setLoading(false);
            }}
          >
            <Document
              file={file}
              onLoadSuccess={onDocumentLoadSuccess}
              onLoadError={onDocumentLoadError}
              loading={
                <div className="flex flex-col items-center gap-4">
                  <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-slate-600">Loading PDF...</p>
                </div>
              }
              error={
                <div className="flex-1 overflow-auto">
                  <PlaceholderPdf contractName={contractName} totalPages={numPages || 32} />
                </div>
              }
              options={{
                httpHeaders: {},
                withCredentials: false,
              }}
            >
              <Page
                pageNumber={page}
                renderTextLayer={true}
                renderAnnotationLayer={true}
                className="shadow-2xl border border-slate-300"
              />
            </Document>
          </PdfErrorBoundary>
        )}
      </div>
    </div>
  );
}
