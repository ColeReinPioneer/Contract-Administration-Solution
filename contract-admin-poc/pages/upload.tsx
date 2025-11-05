import { useState } from "react";
import Link from "next/link";

export default function Upload() {
  const [status, setStatus] = useState<string>("");
  const [loading, setLoading] = useState(false);

  async function onFakeUpload() {
    setLoading(true);
    try {
      const res = await fetch("/api/upload", { method: "POST" });
      const data = await res.json();
      setStatus(`${data.message} (Items: ${data.totalItems}, Flagged: ${data.flaggedItems})`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-800 mb-2">Upload Contract</h1>
            <p className="text-slate-600">Upload your contract document to extract and track obligations</p>
          </div>
          <Link href="/dashboard" className="px-4 py-2 text-blue-600 hover:text-blue-700 font-medium">
            View Dashboard →
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          <div className="p-12">
            <div className="border-2 border-dashed border-slate-300 rounded-2xl p-16 text-center hover:border-blue-400 hover:bg-blue-50/50 transition-all duration-300">
              <div className="space-y-6">
                <div className="mx-auto w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-2">Drop your contract file here</h3>
                  <p className="text-slate-500 mb-6">or click below to simulate upload</p>
                  <button
                    onClick={onFakeUpload}
                    disabled={loading}
                    className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? "Processing..." : "Simulate Upload"}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {status && (
            <div className="border-t border-slate-200 bg-gradient-to-r from-green-50 to-emerald-50 p-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-slate-800 font-medium mb-1">Upload Successful!</p>
                  <p className="text-slate-600">{status}</p>
                  <Link href="/dashboard" className="inline-block mt-3 text-blue-600 hover:text-blue-700 font-medium">
                    Go to Dashboard →
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
