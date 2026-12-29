import { useOutletContext } from 'react-router-dom';
import { QuickView } from '../components/quickView.jsx';

export function Home() {
  const { openAddRecord } = useOutletContext();

  return (
    <main className="px-4 py-6 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-4">
          <div>
            <h1 className="display">Dashboard</h1>
            <p className="mt-2">Manage your vehicle refueling records</p>
          </div>

          <button type="button" onClick={openAddRecord} className="btn btn-primary">
            Add Record
          </button>
        </header>

        <QuickView />
      </div>
    </main>
  );
}

export default Home;
