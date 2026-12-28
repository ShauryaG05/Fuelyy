import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { getUser } from '../Features/services/api.js';

const NAV_LINKS = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/history', label: 'Fueling History' },
];

const linkClassName = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap transition ${
    isActive ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
  }`;

export function Header({ onAddRecord }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    let ignore = false;
    getUser().then((result) => {
      if (!ignore) setUser(result);
    });
    return () => {
      ignore = true;
    };
  }, []);

  const displayName = user?.name || user?.username || 'Account';

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-900/80 px-6 backdrop-blur">
      {/* Equal side columns keep the middle buttons centred. On narrow screens they drop to a second row. */}
      <div className="mx-auto grid max-w-6xl grid-cols-2 items-center gap-y-2 py-3 md:grid-cols-[1fr_auto_1fr]">
        <Link
          to="/dashboard"
          className="flex items-center gap-2 justify-self-start text-lg font-semibold tracking-tight text-white"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 fill-emerald-400">
            <path d="M12 2.5c-4 5-6.5 8.7-6.5 12a6.5 6.5 0 0 0 13 0c0-3.3-2.5-7-6.5-12Z" />
          </svg>
          Fuelyy
        </Link>

        <nav
          aria-label="Primary"
          className="order-last col-span-2 flex items-center justify-center gap-2 md:order-none md:col-span-1"
        >
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} className={linkClassName}>
              {label}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={onAddRecord}
            className="rounded-lg bg-emerald-500 px-3.5 py-2 text-sm font-semibold whitespace-nowrap text-slate-950 transition hover:bg-emerald-400"
          >
            Add Record
          </button>
        </nav>

        <button
          type="button"
          popoverTarget="user-panel"
          className="flex items-center gap-2 justify-self-end rounded-full border border-slate-700 py-1 pr-3 pl-1 text-sm font-medium text-slate-200 transition hover:bg-slate-800"
        >
          <span className="flex size-7 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300 uppercase">
            {displayName.charAt(0)}
          </span>
          <span className="max-w-32 truncate">{displayName}</span>
        </button>

        {/* Native popover: closes on outside click or Escape. */}
        <div
          id="user-panel"
          popover="auto"
          className="inset-auto top-16 right-4 m-0 w-64 rounded-2xl border border-slate-800 bg-slate-900 p-4 text-sm text-slate-100 shadow-xl"
        >
          <p className="truncate font-semibold text-white">{displayName}</p>
          {user?.email ? <p className="truncate text-slate-400">{user.email}</p> : null}
          <Link
            to="/profile"
            onClick={(e) => e.currentTarget.closest('[popover]').hidePopover()}
            className="mt-3 block border-t border-slate-800 pt-3 font-medium text-emerald-400 hover:text-emerald-300"
          >
            View profile
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
