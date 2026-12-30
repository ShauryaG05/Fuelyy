import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PasswordInput } from '../../../components/PasswordInput.jsx';
import { authApi } from '../server/api.js';
import { FUEL_TYPES } from '../../Vehicles/api/api.js';
import { useTitle } from '../../../components/useTitle.js';

export function SignupPage() {
  useTitle('Sign up');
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
    <main className="flex min-h-screen items-center justify-center px-4 py-8">
      <section className="w-full max-w-lg">
        <header className="mb-5">
          <div aria-hidden="true" className="m-stripe mb-4" />
          <h1 className="display">Create your Fuelyy account</h1>
          <p className="mt-2">Register your profile and vehicle details</p>
        </header>

        {error ? (
          <div role="alert" className="alert-error">
            {error}
          </div>
        ) : null}

        {success ? (
          <div role="status" className="alert-success">
            {success}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="signup-name" className="label">
              Name
            </label>
            <input
              id="signup-name"
              name="name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Morgan"
              className="input"
            />
          </div>

          <div>
            <label htmlFor="signup-username" className="label">
              Username
            </label>
            <input
              id="signup-username"
              name="username"
              type="text"
              autoComplete="nickname"
              autoCapitalize="none"
              spellCheck={false}
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="alexmorgan"
              className="input"
            />
          </div>

          <div>
            <label htmlFor="signup-email" className="label">
              Email
            </label>
            <input
              id="signup-email"
              name="email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="input"
            />
          </div>

          <PasswordInput
            id="signup-password"
            label="Password"
            name="password"
            autoComplete="new-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div>
            <label htmlFor="signup-vehicle" className="label">
              Vehicle
            </label>
            <input
              id="signup-vehicle"
              name="vehicle"
              type="text"
              value={vehicle}
              onChange={(e) => setVehicle(e.target.value)}
              placeholder="Toyota Corolla"
              className="input"
            />
          </div>

          <div>
            <label htmlFor="signup-fuel-type" className="label">
              Fuel Type
            </label>
            <select
              id="signup-fuel-type"
              name="fuelType"
              required={vehicle.trim() !== ''}
              value={fuelType}
              onChange={(e) => setFuelType(e.target.value)}
              className="input"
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
            <label htmlFor="signup-odometer" className="label">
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
              className="input"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-primary w-full sm:col-span-2"
          >
            {isSubmitting ? 'Creating account...' : 'Sign up'}
          </button>
        </form>

        <footer className="mt-5 border-t border-hairline pt-4 text-center">
          Already have an account?{' '}
          <Link to="/auth/login" className="btn-text ml-1">
            Log in
          </Link>
        </footer>
      </section>
    </main>
  );
}

export default SignupPage;
