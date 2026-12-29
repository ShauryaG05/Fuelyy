import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { getUser } from '../Features/services/api.js';

const NAV_LINKS = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/history', label: 'Fueling History' },
];

const linkClassName = ({ isActive }) =>
  `border-b-2 px-2 py-1.5 text-sm leading-[1.4] font-normal tracking-[0.5px] whitespace-nowrap ${
    isActive ? 'border-ink text-ink' : 'border-transparent text-body hover:text-ink'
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
    <header className="sticky top-0 z-40 bg-canvas">
      {/* Equal side columns keep the middle buttons centred. On narrow screens they drop to a second row. */}
      <div className="mx-auto box-content grid px-4 sm:px-6 min-h-14 max-w-6xl grid-cols-2 items-center gap-y-2 py-1.5 md:grid-cols-[1fr_auto_1fr]">
        <Link
          to="/dashboard"
          className="flex items-center gap-2 justify-self-start text-lg font-bold text-ink uppercase"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 fill-ink">
            <path d="M12 2.5c-4 5-6.5 8.7-6.5 12a6.5 6.5 0 0 0 13 0c0-3.3-2.5-7-6.5-12Z" />
          </svg>
          Fuelyy
        </Link>

        <nav
          aria-label="Primary"
          className="order-last col-span-2 flex flex-wrap items-center justify-center gap-2 md:order-none md:col-span-1"
        >
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} className={linkClassName}>
              {label}
            </NavLink>
          ))}
          <button type="button" onClick={onAddRecord} className="btn btn-primary">
            Add Record
          </button>
        </nav>

        <button
          type="button"
          popoverTarget="user-panel"
          className="flex h-9 cursor-pointer items-center gap-2 justify-self-end text-ink"
        >
          <span className="flex size-7 items-center justify-center rounded-full bg-elevated uppercase">
            {displayName.charAt(0)}
          </span>
          <span className="max-w-32 truncate">{displayName}</span>
        </button>

        {/* Native popover: closes on outside click or Escape. */}
        <div
          id="user-panel"
          popover="auto"
          className="inset-auto top-14 right-4 m-0 w-64 rounded-none bg-elevated p-4 text-body"
        >
          <p className="truncate font-bold text-ink">{displayName}</p>
          {user?.email ? <p className="truncate">{user.email}</p> : null}
          <Link
            to="/profile"
            onClick={(e) => e.currentTarget.closest('[popover]').hidePopover()}
            className="btn-text mt-3 block border-t border-body/25 pt-3"
          >
            View profile
          </Link>
        </div>
      </div>
      <div aria-hidden="true" className="m-stripe" />
    </header>
  );
}

export default Header;
