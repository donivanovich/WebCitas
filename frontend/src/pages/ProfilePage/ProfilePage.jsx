import { useEffect, useState } from 'react';
import { Calendar, Mail, Phone, User } from 'lucide-react';
import { toast } from 'sonner';
import { getProfile } from '../../services/userService';
import './ProfilePage.css';

export default function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      try {
        const data = await getProfile();
        if (!active) return;
        setProfile(data);
        setError('');
      } catch (err) {
        if (!active) return;
        setError(err.message);
        if (!err.isAuthError) {
          toast.error(err.message);
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProfile();
    return () => {
      active = false;
    };
  }, [reloadKey]);

  function handleRetry() {
    setLoading(true);
    setError('');
    setReloadKey((prev) => prev + 1);
  }

  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner"></div>
        <span>Cargando perfil...</span>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="card empty-state">
        <p>{error || 'No se pudo cargar el perfil'}</p>
        <button type="button" className="btn btn-secondary" onClick={handleRetry}>
          Reintentar
        </button>
      </div>
    );
  }

  const fullName = `${profile.name || ''} ${profile.lastname || ''}`.trim();
  const initials = (
    (profile.name?.[0] || profile.username?.[0] || 'U') +
    (profile.lastname?.[0] || '')
  ).toUpperCase();

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Mi Perfil</h1>
          <p className="page-subtitle">Información personal de tu cuenta</p>
        </div>
      </div>

      <div className="card profile-card">
        <div className="profile-top">
          <div className="profile-avatar">{initials}</div>
          <div className="profile-identity">
            <h2>{fullName || profile.username}</h2>
            <p>@{profile.username}</p>
          </div>
          <span className="badge badge-success">Sesión activa</span>
        </div>

        <div className="profile-grid">
          <div className="profile-item">
            <div className="profile-item-label">
              <User size={16} />
              <span>Usuario</span>
            </div>
            <div className="profile-item-value">{profile.username}</div>
          </div>

          <div className="profile-item">
            <div className="profile-item-label">
              <User size={16} />
              <span>Nombre completo</span>
            </div>
            <div className="profile-item-value">{fullName || 'No indicado'}</div>
          </div>

          <div className="profile-item">
            <div className="profile-item-label">
              <Mail size={16} />
              <span>Email</span>
            </div>
            <div className="profile-item-value">{profile.email || 'No indicado'}</div>
          </div>

          <div className="profile-item">
            <div className="profile-item-label">
              <Phone size={16} />
              <span>Teléfono</span>
            </div>
            <div className="profile-item-value">{profile.phone || 'No indicado'}</div>
          </div>

          <div className="profile-item">
            <div className="profile-item-label">
              <Calendar size={16} />
              <span>Fecha de nacimiento</span>
            </div>
            <div className="profile-item-value">{profile.date || 'No indicada'}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
