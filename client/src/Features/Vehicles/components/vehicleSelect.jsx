import { useEffect, useState } from 'react';
import { addVehicle, getVehicles } from '../api/api.js';

/** Dropdown of the user's vehicles, with an inline form to add another. */
export function VehicleSelect({ value, onChange, className }) {
  const [vehicles, setVehicles] = useState(null); // null = still loading
  const [isAdding, setIsAdding] = useState(false);
  const [name, setName] = useState('');
  const [isSaving, setIsSaving] = useState(false);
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

  async function handleAdd(event) {
    event.preventDefault();
    setError('');
    setIsSaving(true);
    try {
      const vehicle = await addVehicle(name);
      setVehicles((current) => [...(current ?? []), vehicle]);
      onChange(vehicle.id);
      setName('');
      setIsAdding(false);
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Could not add the vehicle.');
    } finally {
      setIsSaving(false);
    }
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
            {vehicle.name}
          </option>
        ))}
      </select>

      {isAdding ? (
        <form onSubmit={handleAdd} className="flex items-end gap-2">
          <input
            aria-label="New vehicle name"
            required
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Honda Activa"
            className={className}
          />
          <button
            type="submit"
            disabled={isSaving}
            className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium whitespace-nowrap text-slate-200 hover:bg-slate-800 disabled:opacity-60"
          >
            {isSaving ? 'Adding...' : 'Add'}
          </button>
        </form>
      ) : null}

      {error ? (
        <p role="alert" className="mt-2 text-sm text-red-300">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default VehicleSelect;
