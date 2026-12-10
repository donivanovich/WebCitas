import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Building2,
  CalendarDays,
  CalendarPlus,
  Clock,
  LogOut,
  User,
} from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../../context/AuthContext';
import './Layout.css';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    toast.success('Sesión cerrada');
    navigate('/login');
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <div>
          <div className="sidebar-brand">
            <div className="sidebar-logo">+</div>
            <div>
              <h2>WebCitas</h2>
              <span>Clínica Médica</span>
            </div>
          </div>

          <nav className="sidebar-nav">
            <NavLink to="/" end className="sidebar-link">
              <CalendarDays size={18} />
              <span>Mis Citas</span>
            </NavLink>

            <NavLink to="/citas/nueva" className="sidebar-link">
              <CalendarPlus size={18} />
              <span>Nueva Cita</span>
            </NavLink>

            <NavLink to="/agenda" className="sidebar-link">
              <Clock size={18} />
              <span>Agenda</span>
            </NavLink>

            <NavLink to="/centros" className="sidebar-link">
              <Building2 size={18} />
              <span>Centros</span>
            </NavLink>

            <NavLink to="/perfil" className="sidebar-link">
              <User size={18} />
              <span>Mi Perfil</span>
            </NavLink>
          </nav>
        </div>

        <div className="sidebar-footer">
          <div className="sidebar-user">
            <strong>{user?.name || user?.username || 'Usuario'}</strong>
            <span>@{user?.username}</span>
          </div>
          <button
            type="button"
            className="btn btn-danger sidebar-logout"
            onClick={handleLogout}
          >
            <LogOut size={16} />
            <span>Cerrar sesión</span>
          </button>
        </div>
      </aside>

      <main className="layout-main">
        <Outlet />
      </main>
    </div>
  );
}
