import { useOutletContext } from 'react-router-dom';
import { QuickView } from '../components/quickView.jsx';

export function Home() {
  const { openAddRecord } = useOutletContext();

  return (
    <main className="px-6 py-10">
      <div className="mx-auto max-w-4xl">
        <header className="flex items-center justify-between border-b border-slate-800 pb-6">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-white">Dashboard</h1>
            <p className="mt-1 text-sm text-slate-400">Manage your vehicle refueling records</p>
          </div>

          <button
            type="button"
            onClick={openAddRecord}
            className="rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Add Record
          </button>
        </header>

        <QuickView />
      </div>
    </main>
  );
}

export default Home;
