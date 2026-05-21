const API_BASE = '/api/v1';

async function apiFetch(url, options) {
  const res = await fetch(url, options);
  const contentType = res.headers.get('content-type') || '';
  const isJson = contentType.includes('application/json');

  if (!res.ok) {
    const body = isJson ? await res.json() : await res.text();
    const message = isJson ? (body.error || body.message || res.statusText) : res.statusText;
    const error = new Error(message);
    error.status = res.status;
    error.body = body;
    if (isJson && body.details) {
      error.details = body.details;
      error.message = body.details.map((d) => d.message).join(', ');
    }
    throw error;
  }

  if (!isJson) {
    throw new Error(`Expected JSON response but got ${contentType}`);
  }

  return res.json();
}

export const api = {
  async getProducts(category, search) {
    const params = new URLSearchParams();
    if (category) params.append('category', category);
    if (search) params.append('search', search);
    return apiFetch(`${API_BASE}/products?${params}`);
  },

  async getCategories() {
    return apiFetch(`${API_BASE}/products/categories`);
  },

  async placeOrder(items, notes, token) {
    return apiFetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ items, notes }),
    });
  },

  async createPaymentIntent(items, notes, delivery, token) {
    return apiFetch(`${API_BASE}/payments/create-intent`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ items, notes, delivery }),
    });
  },

  async confirmPayment(orderId, token) {
    return apiFetch(`${API_BASE}/payments/confirm`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ orderId }),
    });
  },

  async getPaymentStatus(orderId, token) {
    return apiFetch(`${API_BASE}/payments/status/${orderId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async getOrders(token) {
    return apiFetch(`${API_BASE}/orders`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async getRewards(token) {
    return apiFetch(`${API_BASE}/rewards`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  },
};
