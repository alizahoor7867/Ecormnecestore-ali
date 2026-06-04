import api from '@/lib/api';

export const register = (data) =>
  api.post('/auth/register', data).then((r) => r.data);

export const login = (data) =>
  api.post('/auth/login', data).then((r) => r.data);

export const adminLogin = (data) =>
  api.post('/auth/admin/login', data).then((r) => r.data);

export const riderLogin = (data) =>
  api.post('/auth/rider/login', data).then((r) => r.data);

export const getProfile = () =>
  api.get('/auth/profile').then((r) => r.data);

export const updateProfile = (data) =>
  api.put('/auth/profile', data).then((r) => r.data);
