import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../server/api.js';
import { FUEL_TYPES } from '../../Vehicles/api/api.js';

const inputClassName =
  'mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-emerald-500 focus:outline-none';

export function SignupPage() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [fuelType, setFuelType] = useState('');
  const [odometerReading, setOdometerReading] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSuccess('');
    setIsSubmitting(true);

    try {
      const result = await authApi.signup(
        name,
        username,
        email,
        password,
        vehicle,
        fuelType,
        odometerReading
      );
      setSuccess(result.message || 'User registered successfully');
      setTimeout(() => navigate('/dashboard'), 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10 text-slate-100">
      <section className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/70 p-8 shadow-xl">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight text-white">
            Create your Fuelyy account
          </h1>
          <p className="mt-1 text-sm text-slate-400">Register your profile and vehicle details</p>
        </header>

        {error ? (
          <div
            role="alert"
            className="mb-4 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-300"
          >
            {error}
          </div>
        ) : null}

        {success ? (
          <div
            role="status"
            className="mb-4 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300"
          >
            {success}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="signup-name" className="block text-sm font-medium text-slate-300">
              Name
            </label>
            <input
              id="signup-name"
              name="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Morgan"
              className={inputClassName}
            />
          </div>

          <div>
            <label htmlFor="signup-username" className="block text-sm font-medium text-slate-300">
              Username
            </label>
            <input
              id="signup-username"
              name="username"
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="alexmorgan"
              className={inputClassName}
            />
          </div>

          <div>
            <label htmlFor="signup-email" className="block text-sm font-medium text-slate-300">
              Email
            </label>
            <input
              id="signup-email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={inputClassName}
            />
          </div>

          <div>
            <label htmlFor="signup-password" className="block text-sm font-medium text-slate-300">
              Password
            </label>
            <input
              id="signup-password"
              name="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className={inputClassName}
            />
          </div>

          <div>
            <label htmlFor="signup-vehicle" className="block text-sm font-medium text-slate-300">
              Vehicle
            </label>
            <input
              id="signup-vehicle"
              name="vehicle"
              type="text"
              value={vehicle}
              onChange={(e) => setVehicle(e.target.value)}
              placeholder="Toyota Corolla"
              className={inputClassName}
            />
          </div>

          <div>
            <label htmlFor="signup-fuel-type" className="block text-sm font-medium text-slate-300">
              Fuel Type
            </label>
            <select
              id="signup-fuel-type"
              name="fuelType"
              required={vehicle.trim() !== ''}
              value={fuelType}
              onChange={(e) => setFuelType(e.target.value)}
              className={inputClassName}
            >
              <option value="">Select fuel type</option>
              {FUEL_TYPES.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="signup-odometer" className="block text-sm font-medium text-slate-300">
              Odometer Reading
            </label>
            <input
              id="signup-odometer"
              name="odometer_reading"
              type="number"
              min="0"
              step="0.01"
              value={odometerReading}
              onChange={(e) => setOdometerReading(e.target.value)}
              placeholder="0"
              className={inputClassName}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'Creating account...' : 'Sign up'}
          </button>
        </form>

        <footer className="mt-6 text-center text-sm text-slate-400">
          Already have an account?{' '}
          <Link to="/auth/login" className="font-medium text-emerald-400 hover:text-emerald-300">
            Log in
          </Link>
        </footer>
      </section>
    </main>
  );
}

export default SignupPage;
