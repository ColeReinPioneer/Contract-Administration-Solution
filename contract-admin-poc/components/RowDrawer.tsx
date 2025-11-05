import React from "react";

interface RowDrawerProps {
  item: any;
  isOpen: boolean;
  onClose: () => void;
}

export default function RowDrawer({ item, isOpen, onClose }: RowDrawerProps) {
  if (!isOpen || !item) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end">
      <div className="bg-white w-full max-h-[80vh] overflow-y-auto rounded-t-2xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">{item.section_title}</h2>
          <button onClick={onClose} className="text-2xl">×</button>
        </div>
        
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold">Actions & Notes</h3>
            <p className="text-sm">{item.actions_notes}</p>
          </div>

          {item.source?.page_refs?.[0]?.page && (
            <div>
              <h3 className="font-semibold">Source</h3>
              <img 
                src={`/samples/page${item.source.page_refs[0].page}.png`} 
                alt={`Page ${item.source.page_refs[0].page}`}
                className="max-w-full border rounded"
              />
            </div>
          )}

          <div>
            <h3 className="font-semibold">Owners</h3>
            <div className="flex flex-wrap gap-2 mt-2">
              {[...(item.qisg_owners || []), ...(item.xcel_owners || [])].map((owner: string, i: number) => (
                <span key={i} className="px-2 py-1 bg-blue-100 rounded text-sm">{owner}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

