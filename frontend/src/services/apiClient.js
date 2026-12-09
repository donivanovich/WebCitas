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

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401 && data.msg && endpoint !== '/login') {
      localStorage.removeItem('token');
      window.dispatchEvent(new Event('auth:expired'));
    }

    const error = new Error(data.error || data.msg || 'Error en la petición');
    error.status = response.status;
    throw error;
  }

  return data;
}
