const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';

export async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem('token');

  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });
  } catch {
    throw new Error('No se pudo conectar con el servidor. Comprueba que la API está encendida.');
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const isJwtError =
      (response.status === 401 || response.status === 422) &&
      Boolean(data.msg) &&
      endpoint !== '/login';

    if (isJwtError) {
      const hadToken = Boolean(localStorage.getItem('token'));
      localStorage.removeItem('token');
      if (hadToken) {
        window.dispatchEvent(new Event('auth:expired'));
      }

      const authError = new Error('Tu sesión ha caducado. Inicia sesión de nuevo.');
      authError.status = response.status;
      authError.isAuthError = true;
      throw authError;
    }

    const error = new Error(data.error || data.msg || 'Error en la petición');
    error.status = response.status;
    throw error;
  }

  return data;
}
