import { useState, useEffect } from 'react';
import Header from '../../../components/Header.jsx';
import { AddRecord } from '../../../components/addRecord.jsx';
import { getProfileKey } from '../api/api.js';

// One card per figure; `key` must match the field name in the API response.
const PROFILE_KEYS = [
  { key: 'mileage', label: 'Mileage' },
  { key: 'totalCost', label: 'Total Cost' },
];

function formatValue(value) {
  if (value === null || value === undefined) return '—';
  return Number(value).toLocaleString(undefined, { maximumFractionDigits: 2 });
}

export function Home() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const [profile, setProfile] = useState(null); // null = still loading
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let ignore = false;
    getProfileKey()
      .then((result) => {
        if (!ignore) setProfile(result ?? {});
      })
      .catch(() => {
        if (!ignore) setHasError(true);
      });
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header onAddRecord={() => setIsFormOpen(true)} />

      <main className="px-6 py-10">
        <div className="mx-auto max-w-4xl">
          <header className="flex items-center justify-between border-b border-slate-800 pb-6">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-white">Dashboard</h1>
              <p className="mt-1 text-sm text-slate-400">Manage your vehicle refueling records</p>
            </div>

            <button
              type="button"
              onClick={() => setIsFormOpen(true)}
              className="rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              Add Record
            </button>
          </header>

          {hasError ? (
            <p role="alert" className="mt-6 text-sm text-red-300">
              Could not load your figures. Please refresh the page.
            </p>
          ) : (
            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              {PROFILE_KEYS.map(({ key, label }) => (
                <div key={key} className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
                  <dt className="text-sm text-slate-400">{label}</dt>
                  <dd className="mt-2 text-3xl font-semibold text-white">
                    {profile ? formatValue(profile[key]) : 'Loading...'}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </main>

      {isFormOpen ? <AddRecord onClose={() => setIsFormOpen(false)} /> : null}
    </div>
  );
}

export default Home;
