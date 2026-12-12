import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { toast } from 'sonner';
import { createCenter } from '../../services/centersService';
import './CenterModal.css';

export default function CenterModal({ isOpen, onClose, onCreated }) {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(e) {
      if (e.key === 'Escape' && !submitting) {
        onClose();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, submitting, onClose]);

  if (!isOpen) {
    return null;
  }

  function handleClose() {
    if (submitting) return;
    setError('');
    onClose();
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!name.trim() || !address.trim()) {
      setError('El nombre y la dirección son obligatorios');
      return;
    }

    setSubmitting(true);
    try {
      await createCenter({
        name: name.trim(),
        address: address.trim(),
        phone: phone.trim(),
      });
      toast.success('Centro creado correctamente');
      setName('');
      setAddress('');
      setPhone('');
      onCreated();
      onClose();
    } catch (err) {
      setError(err.message);
      if (!err.isAuthError) {
        toast.error(err.message);
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div
        className="modal-content card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="center-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2 id="center-modal-title">Nuevo Centro Médico</h2>
          <button
            type="button"
            className="modal-close-btn"
            onClick={handleClose}
            aria-label="Cerrar"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="center-name">
              Nombre del centro *
            </label>
            <input
              id="center-name"
              type="text"
              className="form-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej: Centro de Salud Madrid Centro"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="center-address">
              Dirección *
            </label>
            <input
              id="center-address"
              type="text"
              className="form-input"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Ej: Calle Gran Vía, 1, Madrid"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="center-phone">
              Teléfono (opcional)
            </label>
            <input
              id="center-phone"
              type="tel"
              className="form-input"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Ej: 910000000"
            />
          </div>

          {error && <div className="modal-error">{error}</div>}

          <div className="modal-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleClose}
              disabled={submitting}
            >
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Guardando...' : 'Crear centro'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
