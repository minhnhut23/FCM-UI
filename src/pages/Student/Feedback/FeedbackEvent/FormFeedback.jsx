import { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router';
import Swal from 'sweetalert2';
import BackButton from '../../../../components/common/Frame/AttachedItem/BackButton';
import { feedbackService } from '../../../../services/feedbackService';

export default function FormFeedback() {
  const navigate = useNavigate();
  const { id } = useParams(); // eventId
  const location = useLocation();

  // Determine if we are in Edit mode based on the URL path
  const isEditMode = location.pathname.includes('/edit/');

  const [form, setForm] = useState(null);
  const [answers, setAnswers] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // Load Form and Existing Answers (if editing)
  const fetchData = useCallback(async () => {
    try {
      // 1. Fetch the Form Structure
      const formData = await feedbackService.getEventFeedbackForm(id);
      if (!formData) return;

      const sortedQuestions = formData.questions?.sort(
        (a, b) => a.orderIndex - b.orderIndex
      );
      setForm({ ...formData, questions: sortedQuestions });

      // 2. If Edit Mode, fetch existing answers to pre-fill
      if (isEditMode) {
        const existingResponse =
          await feedbackService.getUserAnswersForEvent(id);
        if (existingResponse && existingResponse.answers) {
          const prefilledAnswers = {};

          existingResponse.answers.forEach(ans => {
            const question = sortedQuestions.find(q => q.id === ans.questionId);

            // If it's a checkbox, convert the comma-separated string back to an array
            if (question && question.type === 'CHECKBOX') {
              prefilledAnswers[ans.questionId] = ans.value
                ? ans.value.split(', ')
                : [];
            } else {
              prefilledAnswers[ans.questionId] = ans.value;
            }
          });

          setAnswers(prefilledAnswers);
        }
      }
    } catch (err) {
      console.error('Fetch error:', err);
      setError('Could not load feedback data.');
    }
  }, [id, isEditMode]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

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
      // Map state to DTO
      const formattedAnswers = form.questions.map(q => {
        const val = answers[q.id];
        return {
          questionId: q.id,
          value: Array.isArray(val) ? val.join(', ') : val || '',
        };
      });

      const payload = {
        formId: form.id,
        answers: formattedAnswers,
      };

      if (isEditMode) {
        // Call Update API (Assuming your service has updateFeedbackAnswers)
        await feedbackService.updateFeedbackAnswers(form.id, payload);
      } else {
        // Call Create API
        await feedbackService.submitFeedbackAnswers(form.id, payload);
      }

      await Swal.fire({
        title: 'Success!',
        text: isEditMode
          ? 'Your feedback has been updated.'
          : 'Your feedback has been submitted.',
        icon: 'success',
        confirmButtonColor: '#ea580c',
      });

      navigate(-1);
    } catch (err) {
      console.error('Submit error:', err);
      const msg =
        err.response?.data?.message ||
        'Failed to process feedback. Please try again.';
      setError(msg);
      Swal.fire('Error', msg, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!form) {
    return (
      <div className='flex min-h-screen items-center justify-center font-bold tracking-widest text-gray-400 uppercase'>
        Loading...
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-white p-4 antialiased'>
      <BackButton />

      <div className='mx-auto max-w-4xl px-6 py-10'>
        <div className='mb-2 flex items-center gap-3'>
          <span className='rounded-full bg-orange-500 px-3 py-1 text-xs font-bold text-white uppercase'>
            {isEditMode ? 'Edit Mode' : 'New Feedback'}
          </span>
        </div>
        <h1 className='text-2xl font-bold tracking-tight text-gray-900 uppercase'>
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
                {q.required && <span className='ml-1 text-red-500'>*</span>}
              </label>
            </div>

            <div className='space-y-4 pl-8'>
              {/* MULTIPLE CHOICE */}
              {q.type === 'MULTIPLE_CHOICE' &&
                q.options?.map(opt => (
                  <label
                    key={opt}
                    className='flex cursor-pointer items-center gap-3 text-gray-600 transition-colors hover:text-orange-600'
                  >
                    <input
                      type='radio'
                      name={q.id}
                      required={q.required}
                      className='h-5 w-5 border-gray-300 text-orange-600 focus:ring-orange-500'
                      checked={answers[q.id] === opt}
                      onChange={() => handleChange(q.id, opt)}
                    />
                    <span className='text-base font-medium'>{opt}</span>
                  </label>
                ))}

              {/* CHECKBOX */}
              {q.type === 'CHECKBOX' &&
                q.options?.map(opt => (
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
                    <span className='text-base font-medium'>{opt}</span>
                  </label>
                ))}

              {/* TEXT */}
              {q.type === 'TEXT' && (
                <textarea
                  required={q.required}
                  value={answers[q.id] || ''}
                  onChange={e => handleChange(q.id, e.target.value)}
                  placeholder='Write your response here...'
                  className='min-h-[150px] w-full rounded-xl border-2 border-gray-100 bg-gray-50 p-4 text-gray-800 transition-all outline-none focus:border-orange-600 focus:bg-white'
                />
              )}
            </div>
          </div>
        ))}

        <div className='flex flex-col items-start gap-6 pt-10'>
          {error && (
            <p className='text-sm font-bold text-red-500 uppercase'>{error}</p>
          )}
          <button
            type='submit'
            disabled={isSubmitting}
            className='min-w-[200px] rounded-full bg-orange-600 px-8 py-4 font-bold text-white shadow-xl shadow-orange-200 transition-all hover:bg-orange-700 active:scale-95 disabled:bg-gray-400'
          >
            {isSubmitting ? 'Processing...' : isEditMode ? 'Update' : 'Submit'}
          </button>
        </div>
      </form>
    </div>
  );
}
