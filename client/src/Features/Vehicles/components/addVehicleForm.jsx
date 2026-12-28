import { useState } from 'react';
import { addVehicle, FUEL_TYPES } from '../api/api.js';

/** Name and fuel type of a new vehicle. Calls `onAdded` with the saved vehicle. */
export function AddVehicleForm({ onAdded, className }) {
  const [name, setName] = useState('');
  const [fuelType, setFuelType] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setIsSaving(true);
    try {
      const vehicle = await addVehicle(name, fuelType);
      setName('');
      setFuelType('');
      onAdded(vehicle);
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Could not add the vehicle.');
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        aria-label="New vehicle name"
        required
        maxLength={120}
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="e.g. Honda Activa"
        className={className}
      />
      <div className="flex items-end gap-2">
        <select
          aria-label="Fuel type"
          required
          value={fuelType}
          onChange={(e) => setFuelType(e.target.value)}
          className={className}
        >
          <option value="" disabled>
            Select fuel type
          </option>
          {FUEL_TYPES.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <button
          type="submit"
          disabled={isSaving}
          className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium whitespace-nowrap text-slate-200 hover:bg-slate-800 disabled:opacity-60"
        >
          {isSaving ? 'Adding...' : 'Add'}
        </button>
      </div>
      {error ? (
        <p role="alert" className="mt-2 text-sm text-red-300">
          {error}
        </p>
      ) : null}
    </form>
  );
}

export default AddVehicleForm;
