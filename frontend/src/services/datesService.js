import { apiRequest } from './apiClient';

export function createDate(center, date) {
  return apiRequest('/date/create', {
    method: 'POST',
    body: JSON.stringify({ center, date }),
  });
}

export function getDatesByDay(day) {
  return apiRequest('/date/getByDay', {
    method: 'POST',
    body: JSON.stringify({ day }),
  });
}

export function getDatesByUser() {
  return apiRequest('/date/getByUser', {
    method: 'GET',
  });
}

export function deleteDate(center, date) {
  return apiRequest('/date/delete', {
    method: 'POST',
    body: JSON.stringify({ center, date }),
  });
}

export function getAllDates() {
  return apiRequest('/dates', {
    method: 'GET',
  });
}
