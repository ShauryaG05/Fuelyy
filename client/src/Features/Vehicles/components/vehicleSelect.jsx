import { useEffect, useState } from 'react';
import { fuelLabel, getVehicles } from '../api/api.js';
import { AddVehicleForm } from './addVehicleForm.jsx';

/** Dropdown of the user's vehicles, with an inline form to add another. */
export function VehicleSelect({ value, onChange, className }) {
  const [vehicles, setVehicles] = useState(null); // null = still loading
  const [isAdding, setIsAdding] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;
    getVehicles()
      .then((result) => {
        if (ignore) return;
        setVehicles(result);
        // With a single vehicle there is nothing to choose.
        if (result.length === 1) onChange(result[0].id);
      })
      .catch(() => {
        if (!ignore) setError('Could not load your vehicles.');
      });
    return () => {
      ignore = true;
    };
  }, [onChange]);

  function handleAdded(vehicle) {
    setError('');
    setVehicles((current) => [...(current ?? []), vehicle]);
    onChange(vehicle.id);
    setIsAdding(false);
  }

  return (
    <div className="mb-4">
      <div className="flex items-center justify-between">
        <label htmlFor="fuel-vehicle" className="block text-sm font-medium text-slate-300">
          Vehicle
        </label>
        <button
          type="button"
          onClick={() => setIsAdding((open) => !open)}
          className="text-sm font-medium text-emerald-400 hover:text-emerald-300"
        >
          {isAdding ? 'Cancel' : '+ Add vehicle'}
        </button>
      </div>

      <select
        id="fuel-vehicle"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={className}
      >
        <option value="" disabled>
          {vehicles === null ? 'Loading...' : 'Select a vehicle'}
        </option>
        {vehicles?.map((vehicle) => (
          <option key={vehicle.id} value={vehicle.id}>
            {vehicle.name} ({fuelLabel(vehicle.fuel_type)})
          </option>
        ))}
      </select>

      {isAdding ? <AddVehicleForm onAdded={handleAdded} className={className} /> : null}

      {error ? (
        <p role="alert" className="mt-2 text-sm text-red-300">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default VehicleSelect;
