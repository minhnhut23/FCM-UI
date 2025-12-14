import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import RollbackButton from '../../../../components/common/Frame/AttachedItem/RollbackButton';
import { feedbackService } from '../../../../services/feedbackService';

export default function FormFeedback() {
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [answers, setAnswers] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    feedbackService
      .getEventFeedbackTemplate()
      .then(data => setForm(data))
      .catch(() => setError('Không thể tải form khảo sát.'));
  }, []);

  const handleChange = (questionId, value) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const handleCheckboxChange = (questionId, option) => {
    setAnswers(prev => {
      const current = prev[questionId] || [];
      const updated = current.includes(option)
        ? current.filter(o => o !== option)
        : [...current, option];
      return { ...prev, [questionId]: updated };
    });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      await feedbackService.submitFeedbackAnswers(form.id, {
        formId: form.id,
        status: 'submitted',
        answers: Object.entries(answers).map(([questionId, value]) => ({
          questionId,
          value: Array.isArray(value) ? JSON.stringify(value) : value,
        })),
      });
      navigate('/event/feedback'); // quay lại danh sách feedback
    } catch (err) {
      setError('Failed to submit feedback.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!form) return <div className='p-4'>Đang tải form khảo sát...</div>;

  return (
    <div className='p-4'>
      <RollbackButton
        onClick={() => navigate('/event/feedback')}
        label='Back to Feedback List'
      />
      <h1 className='mb-2 pt-3 text-2xl font-semibold text-gray-800'>
        {form.title}
      </h1>
      <p className='mb-6 text-gray-600'>{form.description}</p>

      <form onSubmit={handleSubmit} className='space-y-8'>
        {/* render tất cả câu hỏi từ API */}
        {form?.questions?.map(q => (
          <div key={q.id}>
            <p className='mb-3 text-lg font-semibold text-gray-700'>
              {q.question}
            </p>

            {/* render theo type */}
            {q.type === 'MULTIPLE_CHOICE' && (
              <div className='flex gap-4'>
                {q.options.map(opt => (
                  <label key={opt} className='flex items-center gap-2'>
                    <input
                      type='radio'
                      name={q.id}
                      value={opt}
                      checked={answers[q.id] === opt}
                      onChange={() => handleChange(q.id, opt)}
                    />
                    {opt}
                  </label>
                ))}
              </div>
            )}

            {q.type === 'CHECKBOX' && (
              <div className='flex flex-col gap-2'>
                {q.options.map(opt => (
                  <label key={opt} className='flex items-center gap-2'>
                    <input
                      type='checkbox'
                      name={q.id}
                      value={opt}
                      checked={(answers[q.id] || []).includes(opt)}
                      onChange={() => handleCheckboxChange(q.id, opt)}
                    />
                    {opt}
                  </label>
                ))}
              </div>
            )}

            {q.type === 'TEXT' && (
              <textarea
                value={answers[q.id] || ''}
                onChange={e => handleChange(q.id, e.target.value)}
                className='w-full rounded-lg border border-gray-300 bg-gray-100 p-2'
                rows={6}
              />
            )}
          </div>
        ))}

        {error && <div className='text-red-500'>{error}</div>}
        <button
          type='submit'
          className='rounded-full bg-blue-600 px-6 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-50'
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
        </button>
      </form>
    </div>
  );
}
