import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PasswordInput } from '../../../components/PasswordInput.jsx';
import { authApi } from '../server/api.js';
import { useTitle } from '../../../components/useTitle.js';

export function LoginPage() {
  useTitle('Log in');
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSuccess('');
    setIsSubmitting(true);

    try {
      const result = await authApi.login(email, password);
      setTimeout(() => {
        navigate('/dashboard');
      }, 500);
      setSuccess(result.message || 'Logged in successfully');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-8">
      <section className="w-full max-w-sm">
        <header className="mb-5">
          <div aria-hidden="true" className="m-stripe mb-4" />
          <h1 className="display">Log in to Fuelyy</h1>
          <p className="mt-2">Enter your account credentials</p>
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

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label htmlFor="login-email" className="label">
              Email
            </label>
            <input
              id="login-email"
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
            id="login-password"
            label="Password"
            name="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full">
            {isSubmitting ? 'Logging in...' : 'Log in'}
          </button>
        </form>

        <footer className="mt-5 border-t border-hairline pt-4 text-center">
          Don&apos;t have an account?{' '}
          <Link to="/auth/signup" className="btn-text ml-1">
            Sign up
          </Link>
        </footer>
      </section>
    </main>
  );
}

export default LoginPage;
