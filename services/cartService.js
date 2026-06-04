import api from '@/lib/api';

export const getCart = () => api.get('/cart').then((r) => r.data);

export const addToCart = (productId, quantity = 1) =>
  api.post('/cart', { productId, quantity }).then((r) => r.data);

export const updateCartQuantity = (productId, quantity) =>
  api.put('/cart', { productId, quantity }).then((r) => r.data);

export const removeFromCart = (productId) =>
  api.delete(`/cart/${productId}`).then((r) => r.data);

export const clearCart = () => api.delete('/cart/clear').then((r) => r.data);
