import { useEffect, useState } from 'react';
import { getMileage, getRefuelHistory } from '../../History/Services/api.js';
import { getVehicles } from '../../Vehicles/api/api.js';

// Postgres NUMERIC values arrive as strings.
const sum = (records, key) => records.reduce((total, record) => total + Number(record[key]), 0);

const format = (value) => value.toLocaleString(undefined, { maximumFractionDigits: 2 });

/** Totals across every fueling record of the logged-in user. */
export function QuickView() {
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

  return <QuickViewCards records={records} hasError={hasError} />;
}

/** The mileage and total cards. `records` is null while loading. */
export function QuickViewCards({ records, hasError = false }) {
  const [vehicles, setVehicles] = useState(null); // null = still loading
  const [chosenId, setChosenId] = useState('');
  const [mileage, setMileage] = useState(null); // null = still loading

  // Until the user picks one, show the vehicle that was refueled last.
  const vehicleId = chosenId || records?.[0]?.vehicle_id || vehicles?.[0]?.id || '';
  const shown = records && records.filter((record) => record.vehicle_id === vehicleId);

  useEffect(() => {
    let ignore = false;
    getVehicles()
      .then((result) => {
        if (!ignore) setVehicles(result);
      })
      .catch(() => {
        if (!ignore) setVehicles([]);
      });
    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    if (!vehicleId) return;
    let ignore = false;
    setMileage(null);
    getMileage(vehicleId)
      .then((result) => {
        if (!ignore) setMileage(result);
      })
      .catch(() => {
        if (!ignore) setMileage({ mileage: null, message: 'Could not load mileage' });
      });
    return () => {
      ignore = true;
    };
  }, [vehicleId]);

  // Without a vehicle there is no mileage to ask for.
  const result =
    vehicles && !vehicleId ? { mileage: null, message: 'Add a vehicle to see mileage' } : mileage;

  const cards = [
    {
      label: 'Mileage',
      value: result && (result.mileage === null ? '—' : `${format(result.mileage)} ${result.unit}`),
      note: result?.mileage === null ? result.message : null,
    },
    { label: 'Total Fuel Refilled', value: shown && `${format(sum(shown, 'liters_came'))} L` },
    { label: 'Total Amount Spent', value: shown && format(sum(shown, 'cost_of_fuel')) },
  ];

  return (
    <section aria-labelledby="quick-view-title" className="mt-6">
      <div className="flex items-center justify-between gap-4">
        <h2 id="quick-view-title" className="text-lg font-semibold text-white">
          Quick View
        </h2>
        {vehicles?.length ? (
          <select
            aria-label="Vehicle"
            value={vehicleId}
            onChange={(e) => setChosenId(e.target.value)}
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-emerald-500 focus:outline-none"
          >
            {vehicles.map(({ id, name }) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        ) : null}
      </div>
      {hasError ? (
        <p role="alert" className="mt-3 text-sm text-red-300">
          Could not load your figures. Please refresh the page.
        </p>
      ) : (
        <dl className="mt-3 grid gap-4 sm:grid-cols-3">
          {cards.map(({ label, value, note }) => (
            <div key={label} className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <dt className="text-sm text-slate-400">{label}</dt>
              <dd className="mt-2 text-3xl font-semibold text-white">{value ?? 'Loading...'}</dd>
              {note ? <dd className="mt-2 text-xs text-slate-400">{note}</dd> : null}
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}

export default QuickView;
