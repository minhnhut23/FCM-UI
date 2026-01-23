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
  getEventFeedbackTemplate: async () => {
    const response = await get('/forms/templates/event-feedback');
    return response.data;
  },
  // Submit feedback answers
  submitFeedbackAnswers: async (formId, payload) => {
    const token = localStorage.getItem('access_token'); // nếu bạn lưu token ở localStorage

    const response = await fetch(`/forms/${formId}/answers`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error('Failed to submit feedback');
    }

    return await response.json();
  },
  createFeedbackForm: async eventId => {
    const response = await post(`/forms/events/${eventId}/feedback`);
    return response.data;
  },
  getEventFeedbackForm: async eventId => {
    const response = await get(`/forms/events/${eventId}/feedback`);
    return response.data;
  },
};
