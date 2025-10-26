import api from './api';

export const alertService = {
  getAlerts: () => api.get('/alerts'),
  getResolvedAlerts: () => api.get('/alerts/resolved'),
  resolveAlert: (id) => api.patch(`/alerts/${id}/resolve`),
  getAlertCount: () => api.get('/alerts/count')
};
