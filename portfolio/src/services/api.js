const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000/api').replace(/\/$/, '');

async function request(resource, options = {}) {
  const response = await fetch(`${API_BASE_URL}/${resource}${options.id ? `/${options.id}` : ''}`, {
    method: options.method || 'GET',
    headers: options.body ? { 'Content-Type': 'application/json' } : undefined,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  const result = await response.json().catch(() => ({}));
  if (!response.ok || result.success === false) {
    throw new Error(result.message || `Request failed (${response.status})`);
  }
  return result;
}

export const api = {
  getAll: (resource) => request(resource),
  getById: (resource, id) => request(resource, { id }),
  create: (resource, body) => request(resource, { method: 'POST', body }),
  update: (resource, id, body) => request(resource, { method: 'PUT', id, body }),
  remove: (resource, id) => request(resource, { method: 'DELETE', id }),
};

export const getApiBaseUrl = () => API_BASE_URL;
