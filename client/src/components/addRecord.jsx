import { useEffect, useState } from 'react';
import axios from 'axios';
import { VehicleSelect } from '../Features/Vehicles/components/vehicleSelect.jsx';

const ADD_RECORD_ENDPOINT = `${import.meta.env.VITE_BACKEND_PATH}/api/user/addRecord`;

export function AddRecord({ onClose }) {
  const [vehicleId, setVehicleId] = useState('');
  const [density, setDensity] = useState('');
  const [costOfFuel, setCostOfFuel] = useState('');
  const [litersCame, setLitersCame] = useState('');
  const [odometerReading, setOdometerReading] = useState('');
  const [oldRange, setOldRange] = useState('');
  const [newRange, setNewRange] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!showSuccess) return;

    // Leave the confirmation up briefly, then close the dialog.
    const timer = setTimeout(onClose, 1500);
    return () => clearTimeout(timer);
  }, [showSuccess, onClose]);

  async function handleSubmit(event) {
    console.log('Hey refuel');
    console.log(ADD_RECORD_ENDPOINT);

    event.preventDefault();
    setShowSuccess(false);
    setErrorMessage('');
    console.log('Hey refuel2');
    const fields = { density, costOfFuel, litersCame, odometerReading, oldRange, newRange };
    console.log('Hey refuel3');
    const isInvalid = Object.values(fields).some(
      (value) => value.trim() === '' || !Number.isFinite(Number(value)) || Number(value) < 0
    );
    console.log('Hey refuel4');
    if (isInvalid) {
      setErrorMessage('Please fill in every field with a number of 0 or more.');
      return;
    }
    console.log('Hey refuel5');
    if (!vehicleId) {
      setErrorMessage('Please select a vehicle.');
      return;
    }
    const payload = Object.fromEntries(
      Object.entries(fields).map(([key, value]) => [key, Number(value)])
    );
    payload.vehicleId = vehicleId;
    console.log('Hey refuel6');
    setIsSubmitting(true);

    try {
      const data = await axios.post(ADD_RECORD_ENDPOINT, payload, { withCredentials: true });
      console.log('Hey refuel8');
      if (data.status === 'success') {
        console.log('working good till here ');
      }
      setDensity('');
      setCostOfFuel('');
      setLitersCame('');
      setOdometerReading('');
      setOldRange('');
      setNewRange('');
      setShowSuccess(true);
    } catch {
      setErrorMessage('Could not save the record. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-record-title"
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-6"
      >
        <section className="max-h-full w-full max-w-lg overflow-y-auto rounded-none border border-hairline bg-canvas p-5">
          <header className="mb-4 flex items-center justify-between">
            <h2 id="add-record-title" className="heading">
              Add Refueling Record
            </h2>
            <button type="button" onClick={onClose} className="btn-text">
              Close
            </button>
          </header>

          {showSuccess ? (
            <p role="status" className="alert-success">
              Record saved successfully.
            </p>
          ) : null}

          {errorMessage ? (
            <p role="alert" className="alert-error">
              {errorMessage}
            </p>
          ) : null}

          <VehicleSelect value={vehicleId} onChange={setVehicleId} className="input" />

          <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="fuel-density" className="label">
                Density
              </label>
              <input
                id="fuel-density"
                name="density"
                type="number"
                min="0"
                step="any"
                required
                value={density}
                onChange={(e) => setDensity(e.target.value)}
                placeholder="e.g. 0.74"
                className="input"
              />
            </div>

            <div>
              <label htmlFor="fuel-cost" className="label">
                Cost of Fuel (Total Paid)
              </label>
              <input
                id="fuel-cost"
                name="costOfFuel"
                type="number"
                min="0"
                step="0.01"
                required
                value={costOfFuel}
                onChange={(e) => setCostOfFuel(e.target.value)}
                placeholder="e.g. 2500"
                className="input"
              />
            </div>

            <div>
              <label htmlFor="fuel-liters" className="label">
                Liters Came
              </label>
              <input
                id="fuel-liters"
                name="litersCame"
                type="number"
                min="0"
                step="0.01"
                required
                value={litersCame}
                onChange={(e) => setLitersCame(e.target.value)}
                placeholder="e.g. 25.5"
                className="input"
              />
            </div>

            <div>
              <label htmlFor="fuel-odometer" className="label">
                Odometer Reading
              </label>
              <input
                id="fuel-odometer"
                name="odometerReading"
                type="number"
                min="0"
                step="0.01"
                required
                value={odometerReading}
                onChange={(e) => setOdometerReading(e.target.value)}
                placeholder="e.g. 14250"
                className="input"
              />
            </div>

            <div>
              <label htmlFor="fuel-old-range" className="label">
                Old Range of Vehicle Running
              </label>
              <input
                id="fuel-old-range"
                name="oldRange"
                type="number"
                min="0"
                step="0.01"
                required
                value={oldRange}
                onChange={(e) => setOldRange(e.target.value)}
                placeholder="e.g. 85"
                className="input"
              />
            </div>

            <div>
              <label htmlFor="fuel-new-range" className="label">
                New Range of Vehicle Running
              </label>
              <input
                id="fuel-new-range"
                name="newRange"
                type="number"
                min="0"
                step="0.01"
                required
                value={newRange}
                onChange={(e) => setNewRange(e.target.value)}
                placeholder="e.g. 460"
                className="input"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-1 sm:col-span-2">
              <button type="button" onClick={onClose} className="btn btn-outline">
                Cancel
              </button>
              <button type="submit" disabled={isSubmitting} className="btn btn-primary">
                {isSubmitting ? 'Saving...' : 'Save Record'}
              </button>
            </div>
          </form>
        </section>
      </div>
    </>
  );
}

export default AddRecord;
