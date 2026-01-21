import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import BackButton from '../../../../components/common/Frame/AttachedItem/BackButton';
import { feedbackService } from '../../../../services/feedbackService';

export default function FormFeedback() {
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [answers, setAnswers] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // Mock data khớp hoàn toàn với 2 tấm hình bạn gửi
  const mockTemplate = {
    id: 'template-001',
    title: 'Event Feedback Form',
    description: 'Please share your thoughts to help us improve future events.',
    questions: [
      {
        id: 'q1',
        type: 'MULTIPLE_CHOICE',
        question: 'How would you rate the event?',
        options: ['Excellent', 'Good', 'Average', 'Poor'],
      },
      {
        id: 'q2',
        type: 'CHECKBOX',
        question: 'Which events would you like next?',
        options: ['Teambuilding', 'Workshop', 'Talkshow'],
      },
      {
        id: 'q3',
        type: 'TEXT',
        question: 'Additional feedback',
        options: [],
      },
    ],
  };

  useEffect(() => {
    feedbackService
      .getClubFeedbackTemplate()
      .then(data => {
        // Ưu tiên data từ API, nếu trống thì dùng mockTemplate
        setForm(data?.questions ? data : mockTemplate);
      })
      .catch(() => {
        setForm(mockTemplate); // Hiện mock data để bạn test giao diện
      });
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
      // Dữ liệu chuẩn bị gửi đi
      const payload = {
        formId: form.id,
        status: 'submitted',
        answers: Object.entries(answers).map(([questionId, value]) => ({
          questionId,
          // Nếu là mảng (checkbox) thì biến thành chuỗi "Workshop, Talkshow" để trang List dễ hiển thị
          value: Array.isArray(value) ? value.join(', ') : value,
        })),
      };

      await feedbackService.submitFeedbackAnswers(form.id, payload);
      alert('Feedback sent successfully!');
      navigate('/event/feedback');
    } catch (err) {
      // Khi chưa có Backend, giả lập thành công để xem trang list
      console.log('Submit giả lập:', answers);
      navigate('/event/feedback');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!form)
    return (
      <div className='flex min-h-screen items-center justify-center font-bold text-gray-400 uppercase'>
        Loading...
      </div>
    );

  return (
    <div className='min-h-screen bg-white p-6 font-sans antialiased'>
      <BackButton />
      <div className='mx-auto max-w-4xl px-6 py-10'>
        <h1 className='text-3xl font-bold tracking-tight text-orange-600'>
          {form.title}
        </h1>
        <p className='mt-3 text-base text-gray-500'>{form.description}</p>
      </div>

      <form
        onSubmit={handleSubmit}
        className='mx-auto max-w-4xl space-y-16 px-6 pb-20'
      >
        {form.questions.map((q, idx) => (
          <div key={q.id} className='space-y-6'>
            <div className='flex items-start gap-4'>
              <span className='mt-1 text-sm font-bold text-orange-400'>
                {String(idx + 1).padStart(2, '0')}
              </span>
              <label className='text-lg font-semibold text-gray-800'>
                {q.question}
              </label>
            </div>

            <div className='space-y-4 pl-8'>
              {/* Câu 1: Radio - Rating */}
              {q.type === 'MULTIPLE_CHOICE' &&
                q.options.map(opt => (
                  <label
                    key={opt}
                    className='flex cursor-pointer items-center gap-3 text-gray-600 transition-colors hover:text-orange-600'
                  >
                    <input
                      type='radio'
                      name={q.id}
                      className='h-5 w-5 border-gray-300 text-orange-600 focus:ring-orange-500'
                      checked={answers[q.id] === opt}
                      onChange={() => handleChange(q.id, opt)}
                    />
                    <span className='text-md font-medium'>{opt}</span>
                  </label>
                ))}

              {/* Câu 2: Checkbox - Next Events */}
              {q.type === 'CHECKBOX' &&
                q.options.map(opt => (
                  <label
                    key={opt}
                    className='flex cursor-pointer items-center gap-3 text-gray-600 transition-colors hover:text-orange-600'
                  >
                    <input
                      type='checkbox'
                      className='h-5 w-5 rounded border-gray-300 text-orange-600 focus:ring-orange-500'
                      checked={(answers[q.id] || []).includes(opt)}
                      onChange={() => handleCheckboxChange(q.id, opt)}
                    />
                    <span className='text-md font-medium'>{opt}</span>
                  </label>
                ))}

              {/* Câu 3: Text - Additional */}
              {q.type === 'TEXT' && (
                <textarea
                  value={answers[q.id] || ''}
                  onChange={e => handleChange(q.id, e.target.value)}
                  placeholder='Type your detailed response here...'
                  className='min-h-[150px] w-full rounded-xl border-2 border-gray-100 bg-gray-50 p-4 text-gray-800 transition-all outline-none focus:border-orange-600 focus:bg-white'
                />
              )}
            </div>
          </div>
        ))}

        <div className='flex flex-col items-start gap-6 border-t pt-10'>
          {error && (
            <p className='text-sm font-bold text-red-500 uppercase'>{error}</p>
          )}
          <button
            type='submit'
            disabled={isSubmitting}
            className='min-w-[200px] rounded-full bg-orange-600 px-8 py-4 font-bold text-white shadow-xl shadow-orange-200 transition-all hover:bg-orange-700 active:scale-95 disabled:bg-gray-400'
          >
            {isSubmitting ? 'Sending...' : 'Complete & Send '}
          </button>
        </div>
      </form>
    </div>
  );
}
