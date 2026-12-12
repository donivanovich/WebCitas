import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useAuth } from '../../context/useAuth';
import { toApiDay } from '../../utils/dateFormat';
import './AuthPage.css';

export default function AuthPage() {
  const { isAuthenticated, loginUser, registerUser } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [lastname, setLastname] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  function changeMode(newMode) {
    setMode(newMode);
    setError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Introduce usuario y contraseña');
      return;
    }

    setSubmitting(true);
    try {
      if (mode === 'login') {
        await loginUser(username.trim(), password);
        toast.success('Sesión iniciada');
        navigate('/');
      } else {
        await registerUser({
          username: username.trim(),
          password,
          name: name.trim(),
          lastname: lastname.trim(),
          email: email.trim(),
          phone: phone.trim(),
          date: toApiDay(birthDate),
        });
        toast.success('Cuenta creada correctamente. Ya puedes iniciar sesión');
        setPassword('');
        setMode('login');
      }
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-container card">
        <div className="auth-header">
          <div className="auth-logo">+</div>
          <div className="auth-title">
            <h1>WebCitas</h1>
            <p>Clínica Médica</p>
          </div>
        </div>

        <div className="auth-tabs">
          <button
            type="button"
            className="auth-tab auth-tab-login"
            onClick={() => changeMode('login')}
          >
            Iniciar sesión
          </button>
          <button
            type="button"
            className="auth-tab auth-tab-register"
            onClick={() => changeMode('register')}
          >
            Registrarse
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="username">
              Usuario *
            </label>
            <input
              id="username"
              type="text"
              className="form-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="juanperez"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">
              Contraseña *
            </label>
            <input
              id="password"
              type="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          {mode === 'register' && (
            <>
              <div className="auth-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="name">
                    Nombre
                  </label>
                  <input
                    id="name"
                    type="text"
                    className="form-input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Juan"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="lastname">
                    Apellido
                  </label>
                  <input
                    id="lastname"
                    type="text"
                    className="form-input"
                    value={lastname}
                    onChange={(e) => setLastname(e.target.value)}
                    placeholder="Pérez"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  className="form-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="juan@email.com"
                />
              </div>

              <div className="auth-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="phone">
                    Teléfono
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    className="form-input"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="600000000"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="birthDate">
                    Fecha de nacimiento
                  </label>
                  <input
                    id="birthDate"
                    type="date"
                    className="form-input"
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                  />
                </div>
              </div>
            </>
          )}

          {error && <div className="auth-error-box">{error}</div>}

          <button type="submit" className="btn btn-primary auth-submit" disabled={submitting}>
            {submitting
              ? 'Enviando...'
              : mode === 'login'
                ? 'Entrar'
                : 'Crear cuenta'}
          </button>
        </form>
      </div>
    </div>
  );
}
