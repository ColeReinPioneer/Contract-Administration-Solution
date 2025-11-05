import React from "react";

interface FiltersProps {
  filters: {
    category: string;
    compliance: string;
    openActions: string;
    owner: string;
  };
  onFilterChange: (filters: FiltersProps["filters"]) => void;
}

export default function Filters({ filters, onFilterChange }: FiltersProps) {
  const updateFilter = (key: keyof typeof filters, value: string) => {
    onFilterChange({ ...filters, [key]: value });
  };

  return (
    <div className="grid sm:grid-cols-4 gap-3">
      <select
        className="border rounded-xl p-2"
        value={filters.category}
        onChange={(e) => updateFilter("category", e.target.value)}
      >
        <option value="">Category</option>
        <option>Financial</option>
        <option>Scope</option>
        <option>Schedule</option>
        <option>Compliance</option>
      </select>
      <select
        className="border rounded-xl p-2"
        value={filters.compliance}
        onChange={(e) => updateFilter("compliance", e.target.value)}
      >
        <option value="">Compliance</option>
        <option>Compliant</option>
        <option>At Risk</option>
        <option>Non-Compliant</option>
        <option>Unknown</option>
      </select>
      <select
        className="border rounded-xl p-2"
        value={filters.openActions}
        onChange={(e) => updateFilter("openActions", e.target.value)}
      >
        <option value="">Open Actions?</option>
        <option value="true">Yes</option>
        <option value="false">No</option>
      </select>
      <input
        className="border rounded-xl p-2"
        placeholder="Owner contains..."
        value={filters.owner}
        onChange={(e) => updateFilter("owner", e.target.value)}
      />
    </div>
  );
}

