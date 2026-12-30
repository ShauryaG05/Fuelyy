import { useEffect, useState } from 'react';
import { Loader } from '../../../components/Loader.jsx';
import { getUser } from '../../services/api.js';
import { fuelLabel, getVehicles } from '../../Vehicles/api/api.js';
import { AddVehicleForm } from '../../Vehicles/components/addVehicleForm.jsx';
import { useTitle } from '../../../components/useTitle.js';

export function Profile() {
  useTitle('Profile');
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
        <p role="alert" className="mt-4 text-warning">
          Could not load your vehicles. Please refresh the page.
        </p>
      );
    }
    if (vehicles === null) return <Loader label="Loading vehicles" className="mt-4" />;
    if (vehicles.length === 0) {
      return <p className="mt-4">No vehicles yet. Add one below.</p>;
    }
    return (
      <ul className="mt-4 divide-y divide-body/25">
        {vehicles.map((vehicle) => (
          <li key={vehicle.id} className="flex items-center justify-between gap-4 py-3">
            <span className="truncate text-ink">{vehicle.name}</span>
            <span className="caption border border-hairline px-3 py-1 whitespace-nowrap">
              {fuelLabel(vehicle.fuel_type)}
            </span>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="px-4 py-6 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <header className="border-b border-hairline pb-4">
          <h1 className="display">Profile</h1>
          <p className="mt-2">Your account and vehicles</p>
        </header>

        <section aria-labelledby="account-title" className="card mt-4">
          <h2 id="account-title" className="heading">
            Account
          </h2>
          {user === undefined ? <Loader label="Loading account" className="mt-4" /> : null}
          {user === null ? (
            <p role="alert" className="mt-4 text-warning">
              Could not load your account. Please refresh the page.
            </p>
          ) : null}
          <dl className="mt-4 grid gap-3 sm:grid-cols-3">
            {details.map(([label, value]) => (
              <div key={label}>
                <dt className="caption">{label}</dt>
                <dd className="mt-1 break-words text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="vehicles-title" className="card mt-4">
          <h2 id="vehicles-title" className="heading">
            Vehicles
          </h2>
          {renderVehicles()}
          <div className="mt-4 border-t border-body/25 pt-4">
            <h3 className="caption">Add a vehicle</h3>
            <AddVehicleForm
              onAdded={(vehicle) => setVehicles((current) => [...(current ?? []), vehicle])}
              className="input"
            />
          </div>
        </section>
      </div>
    </div>
  );
}

export default Profile;
