import { useNavigate } from 'react-router-dom';

export function Header({ onAddRecord }) {
  const navigate = useNavigate();
  return (
    <header className="border-b border-slate-800 bg-slate-900/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <nav aria-label="Primary" className="flex items-center gap-4">
          <button
            type="button"
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
            onClick={() => navigate('/history')}
          >
            Fueling History
          </button>

          <button
            type="button"
            onClick={onAddRecord}
            className="rounded-lg bg-emerald-500 px-3.5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Add Record
          </button>
        </nav>

        <button
          type="button"
          className="rounded-lg border border-slate-700 px-3.5 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-800"
        >
          User Profile
        </button>
      </div>
    </header>
  );
}

export default Header;
