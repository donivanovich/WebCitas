import { apiRequest } from './apiClient';

export function getCenters() {
  return apiRequest('/centers', {
    method: 'GET',
  });
}

export function createCenter(centerData) {
  return apiRequest('/centers', {
    method: 'POST',
    body: JSON.stringify(centerData),
  });
}
