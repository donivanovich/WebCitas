import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, CalendarPlus, MapPin, Phone, Plus, Search } from 'lucide-react';
import { toast } from 'sonner';
import CenterModal from '../../components/CenterModal/CenterModal';
import { getCenters } from '../../services/centersService';
import './CentersPage.css';

export default function CentersPage() {
  const [centers, setCenters] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadCenters() {
      try {
        const data = await getCenters();
        if (!active) return;
        setCenters(data);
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

    loadCenters();
    return () => {
      active = false;
    };
  }, [reloadKey]);

  function handleRefresh() {
    setLoading(true);
    setError('');
    setReloadKey((prev) => prev + 1);
  }

  const query = search.trim().toLowerCase();
  const filteredCenters = centers.filter(
    (center) =>
      center.name.toLowerCase().includes(query) ||
      center.address.toLowerCase().includes(query)
  );

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Centros Médicos</h1>
          <p className="page-subtitle">
            Consulta los centros disponibles o registra uno nuevo
          </p>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setModalOpen(true)}
        >
          <Plus size={18} />
          <span>Nuevo Centro</span>
        </button>
      </div>

      <div className="card centers-toolbar">
        <div className="centers-search">
          <Search size={16} className="centers-search-icon" />
          <input
            type="text"
            className="form-input centers-search-input"
            placeholder="Buscar por nombre o dirección..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <span className="centers-count">
          {filteredCenters.length}{' '}
          {filteredCenters.length === 1 ? 'centro' : 'centros'}
        </span>
      </div>

      {loading && (
        <div className="loading-state">
          <div className="spinner"></div>
          <span>Cargando centros...</span>
        </div>
      )}

      {!loading && error && (
        <div className="card empty-state">
          <p>{error}</p>
          <button
            type="button"
            className="btn btn-secondary centers-retry"
            onClick={handleRefresh}
          >
            Reintentar
          </button>
        </div>
      )}

      {!loading && !error && filteredCenters.length === 0 && (
        <div className="card empty-state">
          <p>
            {centers.length === 0
              ? 'No hay centros médicos registrados todavía.'
              : 'No se encontraron centros con ese filtro.'}
          </p>
        </div>
      )}

      {!loading && !error && filteredCenters.length > 0 && (
        <div className="centers-grid">
          {filteredCenters.map((center) => (
            <article key={center.name} className="card center-card">
              <div className="center-card-top">
                <div className="center-icon">
                  <Building2 size={20} />
                </div>
                <h3 className="center-name">{center.name}</h3>
              </div>

              <div className="center-details">
                <p className="center-detail-item">
                  <MapPin size={15} />
                  <span>{center.address}</span>
                </p>
                <p className="center-detail-item">
                  <Phone size={15} />
                  <span>{center.phone || 'Teléfono no indicado'}</span>
                </p>
              </div>

              <div className="center-card-footer">
                <Link
                  to="/citas/nueva"
                  state={{ center: center.name }}
                  className="btn btn-secondary center-book-btn"
                >
                  <CalendarPlus size={16} />
                  <span>Reservar cita</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      <CenterModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreated={handleRefresh}
      />
    </div>
  );
}
