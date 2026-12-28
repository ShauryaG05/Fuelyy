import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header.jsx';
import { AddRecord } from './addRecord.jsx';

/** Shared page shell: navbar, routed page, and the Add Record dialog the navbar opens. */
export function Layout() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const openAddRecord = () => setIsFormOpen(true);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header onAddRecord={openAddRecord} />

      <Outlet context={{ openAddRecord }} />

      {isFormOpen ? <AddRecord onClose={() => setIsFormOpen(false)} /> : null}
    </div>
  );
}

export default Layout;
