import { apiRequest } from './apiClient';

export function getProfile() {
  return apiRequest('/profile', {
    method: 'GET',
  });
}
