import { useEffect, useState } from 'react';
import { Loader } from '../../../components/Loader.jsx';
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
        <p role="alert" className="mt-8 text-warning">
          Could not load your history. Please refresh the page.
        </p>
      );
    }
    if (records === null)
      return <Loader label="Loading history" className="mt-8 flex justify-center" />;
    if (records.length === 0) {
      return <p className="mt-8">No fueling records yet.</p>;
    }

    return (
      <div className="mt-6 overflow-x-auto border-y border-hairline">
        <table className="w-full whitespace-nowrap">
          <thead className="border-b border-hairline">
            <tr>
              <th scope="col" className="caption px-3 py-2 text-left">
                Date
              </th>
              <th scope="col" className="caption px-3 py-2 text-left">
                Vehicle
              </th>
              {COLUMNS.map(({ key, label }) => (
                <th key={key} scope="col" className="caption px-3 py-2 text-right">
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {records.map((record) => (
              <tr key={record.id}>
                <td className="px-3 py-2.5">
                  {new Date(record.created_at).toLocaleDateString(undefined, {
                    dateStyle: 'medium',
                  })}
                </td>
                <td className="px-3 py-2.5">{record.vehicle_name ?? '—'}</td>
                {COLUMNS.map(({ key }) => (
                  <td key={key} className="px-3 py-2.5 text-right text-ink tabular-nums">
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
    <main className="px-4 py-6 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <header className="border-b border-hairline pb-4">
          <h1 className="display">Fueling History</h1>
          <p className="mt-2">Every refueling you have logged</p>
        </header>

        {records?.length ? <QuickViewCards records={records} /> : null}

        {renderRecords()}
      </div>
    </main>
  );
}

export default History;
