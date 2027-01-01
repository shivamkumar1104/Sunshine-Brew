import React from 'react';

export default function DataTable({
  columns = [],
  data = [],
  emptyMessage = 'No records found.',
  keyField = 'id',
}) {
  return (
    <div className="w-full bg-white rounded-3xl border border-oat-border shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="bg-warm-cream/70 border-b border-oat-border">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="px-4 sm:px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.12em] text-espresso-roast/70 whitespace-nowrap"
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-oat-border/60">
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-5 py-12 text-center text-sm text-espresso-roast/60"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              data.map((row, idx) => (
                <tr
                  key={row[keyField] ?? idx}
                  className="hover:bg-warm-cream/35 transition-colors"
                >
                  {columns.map((col) => (
                    <td key={col.key} className="px-4 sm:px-5 py-3.5 text-sm text-espresso-roast">
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
