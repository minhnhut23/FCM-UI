import { get, post, put } from '../utils/api';

export const feedbackService = {
  // Get feedback list, supports pagination if backend supports
  getFeedbacks: async (page = 1, size = 10) => {
    const response = await get(`/feedbacks?page=${page}&size=${size}`);
    return response.data;
  },
  // Get feedback detail
  getFeedbackDetail: async (formId, userId) => {
    const response = await get(`/forms/${formId}/answers/user/${userId}`);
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

  submitFeedbackAnswers: async (formId, payload) => {
    const response = await post(`/forms/${formId}/answers`, payload);
    return response.data;
  },
  getEventFeedbackForm: async eventId => {
    const response = await get(`/forms/events/${eventId}/feedback`);
    return response.data;
  },
  getEventFeedbackList: async eventId => {
    const response = await get(`/forms/events/${eventId}/feedback/all`);
    return response.data; // Should return List<FormAnswerRecordResponse>
  },
  getUserAnswersForEvent: async eventId => {
    const response = await get(`/forms/events/${eventId}/feedbacks/my`);
    return response.data; // Should return List<FormAnswerRecordResponse>
  },
  hasSubmittedEventFeedback: async eventId => {
    const response = await get(`/forms/events/${eventId}/feedbacks/check`);
    return response.data; // Should return List<FormAnswerRecordResponse>
  },
  updateFeedbackAnswers: async (formId, payload) => {
    const response = await put(`/forms/${formId}/answers`, payload);
    return response.data;
  },
};
