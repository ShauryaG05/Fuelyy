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
    <div className="min-h-screen">
      <Header onAddRecord={openAddRecord} />

      <Outlet key={refreshKey} context={{ openAddRecord }} />

      {isFormOpen ? <AddRecord onClose={closeAddRecord} /> : null}
    </div>
  );
}

export default Layout;
