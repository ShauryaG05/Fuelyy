import { useEffect, useState } from 'react';
import { getUser } from '../../services/api.js';
import { fuelLabel, getVehicles } from '../../Vehicles/api/api.js';
import { AddVehicleForm } from '../../Vehicles/components/addVehicleForm.jsx';

const inputClassName =
  'mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-emerald-500 focus:outline-none';

const cardClassName = 'mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-5';

export function Profile() {
  const [user, setUser] = useState(undefined); // undefined = still loading
  const [vehicles, setVehicles] = useState(null); // null = still loading
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let ignore = false;
    getUser().then((result) => {
      if (!ignore) setUser(result);
    });
    getVehicles()
      .then((result) => {
        if (!ignore) setVehicles(result);
      })
      .catch(() => {
        if (!ignore) setHasError(true);
      });
    return () => {
      ignore = true;
    };
  }, []);

  const details = user
    ? [
        ['Name', user.name || '—'],
        ['Username', user.username],
        ['Email', user.email],
        ['Odometer at signup', Number(user.odometer_reading).toLocaleString()],
        [
          'Member since',
          new Date(user.created_at).toLocaleDateString(undefined, { dateStyle: 'medium' }),
        ],
      ]
    : [];

  function renderVehicles() {
    if (hasError) {
      return (
        <p role="alert" className="mt-3 text-sm text-red-300">
          Could not load your vehicles. Please refresh the page.
        </p>
      );
    }
    if (vehicles === null) return <p className="mt-3 text-sm text-slate-400">Loading...</p>;
    if (vehicles.length === 0) {
      return <p className="mt-3 text-sm text-slate-400">No vehicles yet. Add one below.</p>;
    }
    return (
      <ul className="mt-3 divide-y divide-slate-800">
        {vehicles.map((vehicle) => (
          <li key={vehicle.id} className="flex items-center justify-between gap-4 py-3">
            <span className="truncate text-white">{vehicle.name}</span>
            <span className="text-sm text-slate-400">{fuelLabel(vehicle.fuel_type)}</span>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <main className="px-6 py-10">
      <div className="mx-auto max-w-4xl">
        <header className="border-b border-slate-800 pb-6">
          <h1 className="text-2xl font-semibold tracking-tight text-white">Profile</h1>
          <p className="mt-1 text-sm text-slate-400">Your account and vehicles</p>
        </header>

        <section aria-labelledby="account-title" className={cardClassName}>
          <h2 id="account-title" className="text-lg font-semibold text-white">
            Account
          </h2>
          {user === undefined ? <p className="mt-3 text-sm text-slate-400">Loading...</p> : null}
          {user === null ? (
            <p role="alert" className="mt-3 text-sm text-red-300">
              Could not load your account. Please refresh the page.
            </p>
          ) : null}
          <dl className="mt-3 grid gap-4 sm:grid-cols-2">
            {details.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-slate-400">{label}</dt>
                <dd className="mt-1 break-words text-white">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="vehicles-title" className={cardClassName}>
          <h2 id="vehicles-title" className="text-lg font-semibold text-white">
            Vehicles
          </h2>
          {renderVehicles()}
          <div className="mt-4 border-t border-slate-800 pt-4">
            <h3 className="text-sm font-medium text-slate-300">Add a vehicle</h3>
            <AddVehicleForm
              onAdded={(vehicle) => setVehicles((current) => [...(current ?? []), vehicle])}
              className={inputClassName}
            />
          </div>
        </section>
      </div>
    </main>
  );
}

export default Profile;
