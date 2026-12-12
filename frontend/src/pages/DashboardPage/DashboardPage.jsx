import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, CalendarCheck, CalendarPlus, Clock } from 'lucide-react';
import { toast } from 'sonner';
import AppointmentCard from '../../components/AppointmentCard/AppointmentCard';
import { getCenters } from '../../services/centersService';
import { deleteDate, getDatesByUser } from '../../services/datesService';
import { formatReadableDate } from '../../utils/dateFormat';
import './DashboardPage.css';

export default function DashboardPage() {
  const [appointments, setAppointments] = useState([]);
  const [centersCount, setCentersCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cancellingKey, setCancellingKey] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;

    async function fetchData() {
      try {
        const [userDates, centers] = await Promise.all([
          getDatesByUser(),
          getCenters(),
        ]);
        if (!active) return;
        setAppointments(userDates);
        setCentersCount(centers.length);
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

    fetchData();
    return () => {
      active = false;
    };
  }, [reloadKey]);

  function handleRetry() {
    setLoading(true);
    setError('');
    setReloadKey((prev) => prev + 1);
  }

  async function handleCancel(appointment) {
    const confirmed = window.confirm(
      `¿Seguro que quieres cancelar la cita en ${appointment.center} (${formatReadableDate(appointment.date)})?`
    );
    if (!confirmed) return;

    const key = `${appointment.center}-${appointment.date}`;
    setCancellingKey(key);

    try {
      await deleteDate(appointment.center, appointment.date);
      setAppointments((prev) =>
        prev.filter(
          (item) =>
            !(item.center === appointment.center && item.date === appointment.date)
        )
      );
      toast.success('Cita cancelada correctamente');
    } catch (err) {
      if (!err.isAuthError) {
        toast.error(err.message);
      }
    } finally {
      setCancellingKey('');
    }
  }

  const nextAppointment = appointments[0];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Mis Citas</h1>
          <p className="page-subtitle">Consulta y gestiona tus citas activas</p>
        </div>
        <Link to="/citas/nueva" className="btn btn-primary dashboard-new-link">
          <CalendarPlus size={18} />
          <span>Nueva Cita</span>
        </Link>
      </div>

      <div className="dashboard-stats">
        <div className="card stat-card">
          <div className="stat-icon">
            <CalendarCheck size={20} />
          </div>
          <div>
            <p className="stat-label">Citas activas</p>
            <p className="stat-value">{appointments.length}</p>
          </div>
        </div>

        <div className="card stat-card">
          <div className="stat-icon">
            <Clock size={20} />
          </div>
          <div>
            <p className="stat-label">Próxima cita</p>
            <p className="stat-value stat-value-small">
              {nextAppointment ? formatReadableDate(nextAppointment.date) : 'Sin citas'}
            </p>
          </div>
        </div>

        <div className="card stat-card">
          <div className="stat-icon">
            <Building2 size={20} />
          </div>
          <div>
            <p className="stat-label">Centros disponibles</p>
            <p className="stat-value">{centersCount}</p>
          </div>
        </div>
      </div>

      {loading && (
        <div className="loading-state">
          <div className="spinner"></div>
          <span>Cargando tus citas...</span>
        </div>
      )}

      {!loading && error && (
        <div className="card empty-state">
          <p>{error}</p>
          <button
            type="button"
            className="btn btn-secondary dashboard-retry"
            onClick={handleRetry}
          >
            Reintentar
          </button>
        </div>
      )}

      {!loading && !error && appointments.length === 0 && (
        <div className="card empty-state">
          <p>Todavía no tienes ninguna cita programada.</p>
          <Link to="/citas/nueva" className="btn btn-primary dashboard-empty-btn">
            <CalendarPlus size={16} />
            <span>Reservar primera cita</span>
          </Link>
        </div>
      )}

      {!loading && !error && appointments.length > 0 && (
        <div className="dashboard-list">
          {appointments.map((appointment) => {
            const key = `${appointment.center}-${appointment.date}`;
            return (
              <AppointmentCard
                key={key}
                appointment={appointment}
                onCancel={handleCancel}
                cancelling={cancellingKey === key}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
