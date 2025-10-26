import api from './api';

export const analysisService = {
  // Dashboard
  getDashboardStats: () => api.get('/dashboard/stats'),

  // Screenshot Analysis
  uploadScreenshot: (data) => api.post('/screenshots/upload', data),
  getScreenshotAnalyses: () => api.get('/screenshots/analyses'),

  // URL Analysis
  analyzeLink: (data) => api.post('/links/analyze', data),
  getLinkAnalyses: () => api.get('/links/analyses'),

  // Social Media Analysis
  analyzeSocialMedia: (data) => api.post('/social/analyze', data),
  getSocialAnalyses: () => api.get('/social/analyses'),

  // Get specific analysis
  getAnalysisById: (id) => api.get(`/analyses/${id}`)
};
