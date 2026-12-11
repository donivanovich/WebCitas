import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarPlus } from 'lucide-react';
import { toast } from 'sonner';
import TimeSlotPicker from '../../components/TimeSlotPicker/TimeSlotPicker';
import { getCenters } from '../../services/centersService';
import { createDate, getDatesByDay } from '../../services/datesService';
import {
  AVAILABLE_HOURS,
  extractHour,
  getTodayInputDate,
  toApiDateTime,
  toApiDay,
} from '../../utils/dateFormat';
import './CreateDatePage.css';

export default function CreateDatePage() {
  const navigate = useNavigate();

  const [centers, setCenters] = useState([]);
  const [selectedCenter, setSelectedCenter] = useState('');
  const [selectedDate, setSelectedDate] = useState(getTodayInputDate);
  const [selectedHour, setSelectedHour] = useState('');
  const [dayAppointments, setDayAppointments] = useState([]);
  const [loadingCenters, setLoadingCenters] = useState(true);
  const [loadingSlots, setLoadingSlots] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [slotsRefresh, setSlotsRefresh] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadCenters() {
      try {
        const data = await getCenters();
        if (!active) return;
        setCenters(data);
        if (data.length > 0) {
          setSelectedCenter(data[0].name);
        }
      } catch (err) {
        if (!active) return;
        toast.error(err.message);
      } finally {
        if (active) setLoadingCenters(false);
      }
    }

    loadCenters();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const apiDay = toApiDay(selectedDate);
    if (!apiDay) return;

    let active = true;

    async function loadDayAvailability() {
      try {
        const data = await getDatesByDay(apiDay);
        if (!active) return;
        setDayAppointments(data);
      } catch (err) {
        if (!active) return;
        toast.error(err.message);
        setDayAppointments([]);
      } finally {
        if (active) setLoadingSlots(false);
      }
    }

    loadDayAvailability();
    return () => {
      active = false;
    };
  }, [selectedDate, slotsRefresh]);

  function handleCenterChange(value) {
    setSelectedCenter(value);
    setSelectedHour('');
  }

  function handleDateChange(value) {
    setSelectedDate(value);
    setSelectedHour('');
    setLoadingSlots(true);
  }

  const occupiedHours = dayAppointments
    .filter((item) => item.center === selectedCenter)
    .map((item) => extractHour(item.date));

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!selectedCenter || !selectedDate || !selectedHour) {
      setError('Selecciona centro, fecha y una hora disponible');
      return;
    }

    const apiDate = toApiDateTime(selectedDate, selectedHour);
    setSubmitting(true);

    try {
      await createDate(selectedCenter, apiDate);
      toast.success('Cita reservada correctamente');
      navigate('/');
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
      if (err.status === 409) {
        setSelectedHour('');
        setLoadingSlots(true);
        setSlotsRefresh((prev) => prev + 1);
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (loadingCenters) {
    return <div className="loading-state">Cargando centros médicos...</div>;
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Nueva Cita</h1>
          <p className="page-subtitle">
            Elige el centro, la fecha y una franja horaria disponible
          </p>
        </div>
      </div>

      <form className="card create-date-card" onSubmit={handleSubmit}>
        <div className="create-date-row">
          <div className="form-group">
            <label className="form-label" htmlFor="center">
              Centro médico *
            </label>
            <select
              id="center"
              className="form-select"
              value={selectedCenter}
              onChange={(e) => handleCenterChange(e.target.value)}
              required
            >
              {centers.length === 0 && <option value="">No hay centros</option>}
              {centers.map((center) => (
                <option key={center.name} value={center.name}>
                  {center.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="date">
              Fecha *
            </label>
            <input
              id="date"
              type="date"
              className="form-input"
              value={selectedDate}
              min={getTodayInputDate()}
              onChange={(e) => handleDateChange(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Franja horaria *</label>
          <TimeSlotPicker
            hours={AVAILABLE_HOURS}
            occupiedHours={occupiedHours}
            selectedHour={selectedHour}
            onSelect={setSelectedHour}
            loading={loadingSlots}
          />
        </div>

        {selectedCenter && selectedDate && selectedHour && (
          <div className="create-date-summary">
            <strong>Resumen de tu reserva:</strong> {selectedCenter} el{' '}
            {toApiDay(selectedDate)} a las {selectedHour}:00
          </div>
        )}

        {error && <div className="create-date-error">{error}</div>}

        <div className="create-date-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={submitting || !selectedCenter || !selectedHour}
          >
            <CalendarPlus size={18} />
            <span>{submitting ? 'Reservando...' : 'Confirmar cita'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
