import { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { VehicleSelect } from '../Features/Vehicles/components/vehicleSelect.jsx';

const ADD_RECORD_ENDPOINT = `${import.meta.env.VITE_API_URL || '/api'}/user/addRecord`;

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

  const dialogRef = useRef(null);
  // Closing through the element returns focus to the button that opened it; `onClose` follows.
  const close = () => dialogRef.current.close();

  useEffect(() => {
    dialogRef.current.showModal();
  }, []);

  useEffect(() => {
    if (!showSuccess) return;

    // Leave the confirmation up briefly, then close the dialog.
    const timer = setTimeout(close, 1500);
    return () => clearTimeout(timer);
  }, [showSuccess]);

  async function handleSubmit(event) {
    event.preventDefault();
    setShowSuccess(false);
    setErrorMessage('');
    const fields = { density, costOfFuel, litersCame, odometerReading, oldRange, newRange };
    const isInvalid = Object.values(fields).some(
      (value) => value.trim() === '' || !Number.isFinite(Number(value)) || Number(value) < 0
    );
    if (isInvalid) {
      setErrorMessage('Please fill in every field with a number of 0 or more.');
      return;
    }
    if (!vehicleId) {
      setErrorMessage('Please select a vehicle.');
      return;
    }
    const payload = Object.fromEntries(
      Object.entries(fields).map(([key, value]) => [key, Number(value)])
    );
    payload.vehicleId = vehicleId;
    setIsSubmitting(true);

    try {
      await axios.post(ADD_RECORD_ENDPOINT, payload, { withCredentials: true });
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
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="add-record-title"
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-none border border-hairline bg-canvas p-5 text-body backdrop:bg-black/70"
    >
      <header className="mb-4 flex items-center justify-between">
        <h2 id="add-record-title" className="heading">
          Add Refueling Record
        </h2>
        <button type="button" onClick={close} className="btn-text">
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
            inputMode="decimal"
            autoComplete="off"
            max="999"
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
            inputMode="decimal"
            autoComplete="off"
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
            inputMode="decimal"
            autoComplete="off"
            max="200"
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
            inputMode="decimal"
            autoComplete="off"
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
            inputMode="decimal"
            autoComplete="off"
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
            inputMode="decimal"
            autoComplete="off"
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
          <button type="button" onClick={close} className="btn btn-outline">
            Cancel
          </button>
          <button type="submit" disabled={isSubmitting} className="btn btn-primary">
            {isSubmitting ? 'Saving...' : 'Save Record'}
          </button>
        </div>
      </form>
    </dialog>
  );
}

export default AddRecord;
