import React from "react";

interface StatusChipsProps {
  status: string;
}

export default function StatusChips({ status }: StatusChipsProps) {
  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case "compliant":
        return "bg-green-100 text-green-800";
      case "at risk":
        return "bg-yellow-100 text-yellow-800";
      case "non-compliant":
        return "bg-red-100 text-red-800";
      case "unknown":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(status)}`}>
      {status}
    </span>
  );
}

