import { apiRequest } from './apiClient';

export function login(username, password) {
  return apiRequest('/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });
}

export function register(userData) {
  return apiRequest('/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  });
}
