import { useEffect, useState } from 'react';
import { getRefuelHistory } from '../Services/api.js';
import { QuickViewCards } from '../../Dashboard/components/quickView.jsx';

// `key` must match the column name in the records table.
const COLUMNS = [
  { key: 'cost_of_fuel', label: 'Cost' },
  { key: 'liters_came', label: 'Liters' },
  { key: 'density', label: 'Density' },
  { key: 'odometer_reading', label: 'Odometer' },
  { key: 'old_range', label: 'Old Range' },
  { key: 'new_range', label: 'New Range' },
];

// Postgres NUMERIC values arrive as strings.
function formatNumber(value) {
  if (value === null || value === undefined) return '—';
  return Number(value).toLocaleString(undefined, { maximumFractionDigits: 4 });
}

export function History() {
  const [records, setRecords] = useState(null); // null = still loading
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let ignore = false;
    getRefuelHistory()
      .then((result) => {
        if (!ignore) setRecords(result);
      })
      .catch(() => {
        if (!ignore) setHasError(true);
      });
    return () => {
      ignore = true;
    };
  }, []);

  function renderRecords() {
    if (hasError) {
      return (
        <p role="alert" className="mt-6 text-sm text-red-300">
          Could not load your history. Please refresh the page.
        </p>
      );
    }
    if (records === null) return <p className="mt-6 text-sm text-slate-400">Loading...</p>;
    if (records.length === 0) {
      return <p className="mt-6 text-sm text-slate-400">No fueling records yet.</p>;
    }

    return (
      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900">
        <table className="w-full whitespace-nowrap text-sm">
          <thead className="border-b border-slate-800 text-slate-400">
            <tr>
              <th scope="col" className="px-4 py-3 text-left font-medium">
                Date
              </th>
              <th scope="col" className="px-4 py-3 text-left font-medium">
                Vehicle
              </th>
              {COLUMNS.map(({ key, label }) => (
                <th key={key} scope="col" className="px-4 py-3 text-right font-medium">
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {records.map((record) => (
              <tr key={record.id}>
                <td className="px-4 py-3 text-slate-300">
                  {new Date(record.created_at).toLocaleDateString(undefined, {
                    dateStyle: 'medium',
                  })}
                </td>
                <td className="px-4 py-3 text-slate-300">{record.vehicle_name ?? '—'}</td>
                {COLUMNS.map(({ key }) => (
                  <td key={key} className="px-4 py-3 text-right tabular-nums text-white">
                    {formatNumber(record[key])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <main className="px-6 py-10">
      <div className="mx-auto max-w-4xl">
        <header className="border-b border-slate-800 pb-6">
          <h1 className="text-2xl font-semibold tracking-tight text-white">Fueling History</h1>
          <p className="mt-1 text-sm text-slate-400">Every refueling you have logged</p>
        </header>

        {records?.length ? <QuickViewCards records={records} /> : null}

        {renderRecords()}
      </div>
    </main>
  );
}

export default History;
