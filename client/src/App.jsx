import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import LoginPage from './Features/Auth/pages/login.jsx';
import SignupPage from './Features/Auth/pages/signup.jsx';
import Home from './Features/Dashboard/pages/home.jsx';
import History from './Features/History/pages/history.jsx';
import Profile from './Features/Profile/pages/profile.jsx';
import Error404 from './Features/404/error404.jsx';
import Layout from './components/Layout.jsx';
import { ProtectedRoute } from './Features/services/api.js';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/auth/signup" element={<SignupPage />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Home />} />
            <Route path="/history" element={<History />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
        </Route>
        <Route path="*" element={<Error404 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
