import { get, post } from '../utils/api';

export const feedbackService = {
  // Get feedback list, supports pagination if backend supports
  getFeedbacks: async (page = 1, size = 10) => {
    const response = await get(`/feedbacks?page=${page}&size=${size}`);
    return response.data;
  },
  // Get feedback detail
  getFeedbackDetail: async feedbackId => {
    const response = await get(`/feedbacks/${feedbackId}`);
    return response.data;
  },
  // Create new feedback (if needed)
  createFeedback: async data => {
    const response = await post('/feedbacks', data);
    return response.data;
  },
  // Get club feedback template
  getClubFeedbackTemplate: async () => {
    const response = await get('/forms/templates/club-feedback');
    return response.data;
  },
};
