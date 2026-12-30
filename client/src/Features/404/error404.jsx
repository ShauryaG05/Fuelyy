import { Link } from 'react-router-dom';
import { useTitle } from '../../components/useTitle.js';

export function Error404() {
  useTitle('Page not found');
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-8">
      <section className="w-full max-w-md text-center">
        <p className="text-5xl leading-none font-bold text-ink">404</p>
        <h1 className="display mt-4">Page not found</h1>
        <p className="mt-2">The page you are looking for does not exist or has been moved.</p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <Link to="/dashboard" className="btn btn-primary">
            Go to Dashboard
          </Link>
          <Link to="/auth/login" className="btn btn-outline">
            Log in
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Error404;
