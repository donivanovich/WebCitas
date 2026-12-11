import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'sonner';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout/Layout';
import AuthPage from './pages/AuthPage/AuthPage';
import DashboardPage from './pages/DashboardPage/DashboardPage';
import CreateDatePage from './pages/CreateDatePage/CreateDatePage';
import AgendaPage from './pages/AgendaPage/AgendaPage';
import ProfilePage from './pages/ProfilePage/ProfilePage';

function PendingPage({ title }) {
  return (
    <div className="card">
      <h1 className="page-title">{title}</h1>
      <p className="page-subtitle">proximamente</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster position="top-right" richColors />
        <Routes>
          <Route path="/login" element={<AuthPage />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardPage />} />
            <Route path="citas/nueva" element={<CreateDatePage />} />
            <Route path="agenda" element={<AgendaPage />} />
            <Route path="centros" element={<PendingPage title="Centros Médicos" />} />
            <Route path="perfil" element={<ProfilePage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
