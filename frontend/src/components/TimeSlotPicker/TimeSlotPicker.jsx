import { Clock } from 'lucide-react';
import './TimeSlotPicker.css';

export default function TimeSlotPicker({
  hours,
  occupiedHours,
  selectedHour,
  onSelect,
  loading = false,
}) {
  if (loading) {
    return <div className="slots-loading">Comprobando disponibilidad</div>;
  }

  return (
    <div className="slots-wrapper">
      <div className="slots-grid">
        {hours.map((hour) => {
          const isOccupied = occupiedHours.includes(hour);
          const isSelected = selectedHour === hour;

          let slotClass = 'slot-btn';
          if (isOccupied) slotClass += ' slot-occupied';
          if (isSelected) slotClass += ' slot-selected';

          return (
            <button
              key={hour}
              type="button"
              className={slotClass}
              disabled={isOccupied}
              onClick={() => onSelect(hour)}
            >
              <Clock size={14} />
              <span>{hour}:00</span>
            </button>
          );
        })}
      </div>

      <div className="slots-legend">
        <span className="legend-item">
          <span className="legend-dot legend-free"></span>
          Disponible
        </span>
        <span className="legend-item">
          <span className="legend-dot legend-selected"></span>
          Seleccionada
        </span>
        <span className="legend-item">
          <span className="legend-dot legend-occupied"></span>
          Ocupada
        </span>
      </div>
    </div>
  );
}
