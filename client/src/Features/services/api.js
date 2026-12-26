import { createElement, useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

/** Ask the server whether the login cookie belongs to a valid user. Returns the user, or null. */
export async function getUser() {
  try {
    const { data } = await axios.get(`${API_BASE_URL}/api/user/getme`, { withCredentials: true });
    return data?.status === 'success' ? data.user : null;
  } catch {
    return null;
  }
}

/** Route guard: renders the nested routes for a valid user, otherwise redirects to login. */
export function ProtectedRoute() {
  const [user, setUser] = useState(undefined); // undefined = still checking

  useEffect(() => {
    let ignore = false;
    getUser().then((result) => {
      if (!ignore) setUser(result);
    });
    return () => {
      ignore = true;
    };
  }, []);

  if (user === undefined) return null;
  if (user === null) return createElement(Navigate, { to: '/auth/login', replace: true });
  return createElement(Outlet);
}
