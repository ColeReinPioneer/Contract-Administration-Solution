import React from "react";

interface TableProps {
  items: any[];
}

export default function Table({ items }: TableProps) {
  return (
    <div className="overflow-auto border rounded-2xl">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-3 py-2 text-left">Ref</th>
            <th className="px-3 py-2 text-left">Section</th>
            <th className="px-3 py-2 text-left">Title</th>
            <th className="px-3 py-2 text-left">Topic</th>
            <th className="px-3 py-2 text-left">Category</th>
            <th className="px-3 py-2 text-left">Frequency</th>
            <th className="px-3 py-2 text-left">Deliverable</th>
            <th className="px-3 py-2 text-left">Owners (R/A)</th>
            <th className="px-3 py-2 text-left">Open?</th>
            <th className="px-3 py-2 text-left">Compliance</th>
          </tr>
        </thead>
        <tbody>
          {items.map((r, i) => (
            <tr key={i} className="border-t">
              <td className="px-3 py-2">{r.ca_tracker_ref}</td>
              <td className="px-3 py-2">{r.agreement_section}</td>
              <td className="px-3 py-2">{r.section_title}</td>
              <td className="px-3 py-2">{r.topic}</td>
              <td className="px-3 py-2">{r.category}</td>
              <td className="px-3 py-2">{r.frequency}</td>
              <td className="px-3 py-2">{r.deliverable}</td>
              <td className="px-3 py-2">{[...(r.raci_responsible||[]), ...(r.raci_accountable||[])].join(", ")}</td>
              <td className="px-3 py-2">{r.open_actions ? "Yes" : "No"}</td>
              <td className="px-3 py-2">{r.compliance_tracking}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

