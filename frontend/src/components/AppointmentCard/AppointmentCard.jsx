import { Building2, Calendar, Trash2, User } from 'lucide-react';
import { formatReadableDate } from '../../utils/dateFormat';
import './AppointmentCard.css';

export default function AppointmentCard({
  appointment,
  onCancel,
  cancelling = false,
  showUser = false,
}) {
  return (
    <article className="appointment-card card">
      <div className="appointment-info">
        <div className="appointment-header">
          <h3 className="appointment-center">
            <Building2 size={18} />
            <span>{appointment.center}</span>
          </h3>
          <span className="badge badge-success">Activa</span>
        </div>

        <div className="appointment-meta">
          <span className="appointment-meta-item">
            <Calendar size={15} />
            <span>{formatReadableDate(appointment.date)}</span>
          </span>

          {showUser && (
            <span className="appointment-meta-item">
              <User size={15} />
              <span>@{appointment.username}</span>
            </span>
          )}
        </div>

        {appointment.created_at && (
          <p className="appointment-created">Creada el {appointment.created_at}</p>
        )}
      </div>

      {onCancel && (
        <div className="appointment-actions">
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => onCancel(appointment)}
            disabled={cancelling}
          >
            <Trash2 size={16} />
            <span>{cancelling ? 'Cancelando' : 'Cancelar cita'}</span>
          </button>
        </div>
      )}
    </article>
  );
}
