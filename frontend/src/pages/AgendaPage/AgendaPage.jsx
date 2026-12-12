import { useEffect, useState } from 'react';
import { Calendar, List } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../../context/useAuth';
import { getAllDates, getDatesByDay } from '../../services/datesService';
import {
  formatReadableDate,
  getTodayInputDate,
  toApiDay,
} from '../../utils/dateFormat';
import './AgendaPage.css';

export default function AgendaPage() {
  const { user } = useAuth();

  const [mode, setMode] = useState('day');
  const [selectedDate, setSelectedDate] = useState(getTodayInputDate);
  const [selectedCenter, setSelectedCenter] = useState('all');
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadAppointments() {
      try {
        const data =
          mode === 'day'
            ? await getDatesByDay(toApiDay(selectedDate))
            : await getAllDates();
        if (!active) return;
        setAppointments(data);
        setError('');
      } catch (err) {
        if (!active) return;
        setError(err.message);
        if (!err.isAuthError) {
          toast.error(err.message);
        }
        setAppointments([]);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadAppointments();
    return () => {
      active = false;
    };
  }, [mode, selectedDate, reloadKey]);

  function handleModeChange(newMode) {
    if (newMode === mode) return;
    setMode(newMode);
    setSelectedCenter('all');
    setLoading(true);
  }

  function handleDateChange(value) {
    setSelectedDate(value);
    setLoading(true);
  }

  function handleRetry() {
    setLoading(true);
    setError('');
    setReloadKey((prev) => prev + 1);
  }

  const centers = [...new Set(appointments.map((item) => item.center))];

  const filteredAppointments =
    selectedCenter === 'all'
      ? appointments
      : appointments.filter((item) => item.center === selectedCenter);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Agenda de Citas</h1>
          <p className="page-subtitle">
            Consulta las citas activas por día o revisa todo el calendario
          </p>
        </div>
      </div>

      <div className="card agenda-controls">
        <div className="agenda-mode-buttons">
          <button
            type="button"
            className={`btn ${mode === 'day' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => handleModeChange('day')}
          >
            <Calendar size={16} />
            <span>Por día</span>
          </button>

          <button
            type="button"
            className={`btn ${mode === 'all' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => handleModeChange('all')}
          >
            <List size={16} />
            <span>Todas las citas</span>
          </button>
        </div>

        <div className="agenda-filters">
          {mode === 'day' && (
            <input
              type="date"
              className="form-input agenda-date-input"
              value={selectedDate}
              onChange={(e) => handleDateChange(e.target.value)}
            />
          )}

          <select
            className="form-select agenda-center-select"
            value={selectedCenter}
            onChange={(e) => setSelectedCenter(e.target.value)}
          >
            <option value="all">Todos los centros</option>
            {centers.map((center) => (
              <option key={center} value={center}>
                {center}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading && (
        <div className="loading-state">
          <div className="spinner"></div>
          <span>Cargando agenda...</span>
        </div>
      )}

      {!loading && error && (
        <div className="card empty-state">
          <p>{error}</p>
          <button type="button" className="btn btn-secondary" onClick={handleRetry}>
            Reintentar
          </button>
        </div>
      )}

      {!loading && !error && filteredAppointments.length === 0 && (
        <div className="card empty-state">
          <p>
            {mode === 'day'
              ? `No hay citas activas para el ${toApiDay(selectedDate)}.`
              : 'No hay citas activas registradas en el sistema.'}
          </p>
        </div>
      )}

      {!loading && !error && filteredAppointments.length > 0 && (
        <div className="card agenda-table-card">
          <div className="agenda-summary">
            Mostrando <strong>{filteredAppointments.length}</strong>{' '}
            {filteredAppointments.length === 1 ? 'cita' : 'citas'}
          </div>

          <div className="agenda-table-wrapper">
            <table className="agenda-table">
              <thead>
                <tr>
                  <th>Fecha y hora</th>
                  <th>Centro</th>
                  <th>Paciente</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {filteredAppointments.map((item) => (
                  <tr key={`${item.center}-${item.date}-${item.username}`}>
                    <td className="agenda-date-cell">
                      {formatReadableDate(item.date)}
                    </td>
                    <td>{item.center}</td>
                    <td>
                      @{item.username}
                      {user?.username === item.username && (
                        <span className="badge badge-info agenda-me-badge">Tú</span>
                      )}
                    </td>
                    <td>
                      <span className="badge badge-success">Activa</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
