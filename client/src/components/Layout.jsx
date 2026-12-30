import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header.jsx';
import { AddRecord } from './addRecord.jsx';

/** Shared page shell: navbar, routed page, and the Add Record dialog the navbar opens. */
export function Layout() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const openAddRecord = () => setIsFormOpen(true);
  const [refreshKey, setRefreshKey] = useState(0);

  // A new key remounts the routed page, so it loads its data again.
  function closeAddRecord() {
    setIsFormOpen(false);
    setRefreshKey((key) => key + 1);
  }

  return (
    <div className="min-h-dvh">
      <a
        href="#main"
        className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50"
      >
        Skip to content
      </a>
      <Header onAddRecord={openAddRecord} />

      <main id="main" tabIndex={-1}>
        <Outlet key={refreshKey} context={{ openAddRecord }} />
      </main>

      {isFormOpen ? <AddRecord onClose={closeAddRecord} /> : null}
    </div>
  );
}

export default Layout;
