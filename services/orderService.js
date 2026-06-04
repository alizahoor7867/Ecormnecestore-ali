import api from '@/lib/api';

export const placeOrder = (data) =>
  api.post('/orders', data).then((r) => r.data);

export const getMyOrders = () => api.get('/orders/my').then((r) => r.data);

export const getOrder = (id) => api.get(`/orders/${id}`).then((r) => r.data);

export const trackOrder = (trackingNumber) =>
  api.get(`/orders/track/${trackingNumber}`).then((r) => r.data);

export const cancelOrder = (id) =>
  api.put(`/orders/${id}/cancel`).then((r) => r.data);

export const getAllOrders = (status) =>
  api.get('/orders/admin/all', { params: status ? { status } : {} }).then((r) => r.data);

export const updateOrderStatus = (id, data) =>
  api.put(`/orders/${id}/status`, data).then((r) => r.data);

export const assignRider = (id, riderId) =>
  api.put(`/orders/${id}/assign-rider`, { riderId }).then((r) => r.data);

export const getRiderOrders = () =>
  api.get('/orders/rider').then((r) => r.data);

export const updateDeliveryStatus = (id, orderStatus) =>
  api.put(`/orders/rider/${id}/status`, { orderStatus }).then((r) => r.data);
