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

  useEffect(() => {
    feedbackService
      .getEventFeedbackTemplate()
      .then(data => setForm(data))
      .catch(() => setError('Could not load survey form.'));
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
      navigate('/event/feedback');
    } catch (err) {
      setError('Failed to submit feedback.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!form)
    return (
      <div className='flex min-h-screen items-center justify-center text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase'>
        Loading...
      </div>
    );

  return (
    <div className='min-h-screen bg-white p-6 font-sans antialiased'>
      <BackButton />
      <div className='mx-auto px-6 py-10'>
        {/* Navigation & Title */}

        <div className='border-black'>
          <h1 className='text-2xl font-bold tracking-tight text-orange-600 sm:text-3xl'>
            {form.title}
          </h1>
          <p className='mt-3 text-base leading-relaxed text-gray-500'>
            {form.description}
          </p>
        </div>
      </div>

      {/* Questions Area */}
      <form onSubmit={handleSubmit} className='space-y-16 pb-20'>
        {form?.questions?.map((q, idx) => (
          <div key={q.id} className='space-y-6'>
            <div className='flex items-start gap-4'>
              <span className='mt-1 text-[11px] font-bold text-gray-300'>
                {String(idx + 1).padStart(2, '0')}
              </span>
              <label className='text-base font-medium text-gray-800'>
                {q.question}
              </label>
            </div>

            <div className='space-y-3 pl-8'>
              {/* Multiple Choice */}
              {q.type === 'MULTIPLE_CHOICE' &&
                q.options.map(opt => (
                  <label
                    key={opt}
                    className='group text-md flex cursor-pointer items-center gap-3 text-gray-500 transition-colors hover:text-black'
                  >
                    <input
                      type='radio'
                      name={q.id}
                      className='h-3.5 w-3.5 border-gray-300 text-black focus:ring-1 focus:ring-black focus:ring-offset-0'
                      checked={answers[q.id] === opt}
                      onChange={() => handleChange(q.id, opt)}
                    />
                    <span className='transition-transform group-hover:translate-x-0.5'>
                      {opt}
                    </span>
                  </label>
                ))}

              {/* Checkbox */}
              {q.type === 'CHECKBOX' &&
                q.options.map(opt => (
                  <label
                    key={opt}
                    className='group flex cursor-pointer items-center gap-3 text-base text-gray-500 transition-colors hover:text-black'
                  >
                    <input
                      type='checkbox'
                      className='h-3.5 w-3.5 rounded-none border-gray-300 text-black focus:ring-1 focus:ring-black focus:ring-offset-0'
                      checked={(answers[q.id] || []).includes(opt)}
                      onChange={() => handleCheckboxChange(q.id, opt)}
                    />
                    <span className='transition-transform group-hover:translate-x-0.5'>
                      {opt}
                    </span>
                  </label>
                ))}

              {/* Text Area */}
              {q.type === 'TEXT' && (
                <textarea
                  value={answers[q.id] || ''}
                  onChange={e => handleChange(q.id, e.target.value)}
                  placeholder='Type your detailed response here...'
                  className='min-h-[120px] w-full rounded-md border border-gray-200 bg-gray-50/30 p-4 text-base text-gray-800 transition-all outline-none placeholder:text-gray-400 focus:border-orange-600 focus:bg-white focus:ring-1 focus:ring-orange-600/10'
                  onInput={e => {
                    const target = e.currentTarget;
                    target.style.height = 'auto';
                    target.style.height = `${Math.max(120, target.scrollHeight)}px`;
                  }}
                />
              )}
            </div>
          </div>
        ))}

        {/* Bottom Button Area - No Sticky */}

        <div className='flex flex-col items-start gap-6'>
          {error && (
            <p className='text-[11px] font-bold tracking-tight text-red-500 uppercase'>
              {error}
            </p>
          )}
          <button
            type='submit'
            disabled={isSubmitting}
            className='min-w-[150px] rounded-lg bg-orange-600 px-5 py-3 font-semibold text-white shadow-lg transition duration-300 hover:bg-orange-700 disabled:cursor-not-allowed disabled:bg-gray-400'
          >
            {isSubmitting ? 'Processing...' : 'Complete & Send'}
            <span className='absolute bottom-0 left-0 h-1 w-0 bg-blue-500 transition-all group-hover:w-full' />
          </button>
        </div>
      </form>
    </div>
  );
}
