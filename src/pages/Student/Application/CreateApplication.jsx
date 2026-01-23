import { useEffect, useState } from 'react';
import { IoCheckmarkCircle, IoListOutline } from 'react-icons/io5';
import { useNavigate, useParams } from 'react-router';
import BackButton from '../../../components/common/Frame/AttachedItem/BackButton';
import { formService } from '../../../services/formService';

export default function CreateApplication() {
  const { id: clubId } = useParams();
  const navigate = useNavigate();

  const [templates, setTemplates] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // 1. Lấy danh sách mẫu form (Month hoặc Semester)
  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        const data = await formService.getClubReportTemplates();
        setTemplates(data);
      } catch (err) {
        console.error('Failed to fetch templates', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTemplates();
  }, []);

  // Xử lý thay đổi input động
  const handleInputChange = (questionId, value) => {
    setFormData(prev => ({
      ...prev,
      [questionId]: value,
    }));
  };

  // Gửi form
  const handleSubmit = async e => {
    e.preventDefault();
    setSubmitting(true);

    try {
      // Chuyển đổi dữ liệu từ state formData sang cấu trúc mảng answers
      const answers = Object.entries(formData).map(([questionId, value]) => ({
        questionId: questionId,
        // Nếu là mảng (từ checkbox), nối lại bằng dấu phẩy, nếu không thì để chuỗi
        answer: Array.isArray(value) ? value.join(', ') : String(value),
      }));

      const answerRequest = {
        formId: selectedTemplate.id,
        answers: answers,
      };

      // Gọi service (không truyền targetId)
      await formService.submitForm(clubId, answerRequest);

      alert('Report submitted successfully!');
      navigate(-1);
    } catch (err) {
      console.error('Submit error:', err);
      alert(
        'Failed to submit: ' + (err.response?.data?.message || 'Unknown error')
      );
    } finally {
      setSubmitting(false);
    }
  };
  if (loading)
    return <div className='p-10 text-center'>Loading templates...</div>;

  return (
    <div className='mx-auto max-w-4xl p-6'>
      <BackButton />

      {!selectedTemplate ? (
        /* BƯỚC 1: CHỌN LOẠI FORM */
        <div className='mt-8'>
          <h1 className='text-2xl font-black text-gray-800'>
            SELECT <span className='text-orange-500'>TYPE</span>
          </h1>
          <p className='mb-8 text-gray-500'>
            Choose a report template to start
          </p>

          <div className='grid gap-4 md:grid-cols-2'>
            {templates.map(tpl => (
              <div
                key={tpl.id}
                onClick={() => setSelectedTemplate(tpl)}
                className='group cursor-pointer rounded-3xl border-2 border-gray-100 bg-white p-6 transition-all hover:border-orange-500 hover:shadow-xl'
              >
                <div className='mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-500 group-hover:bg-orange-500 group-hover:text-white'>
                  <IoListOutline className='text-2xl' />
                </div>
                <h3 className='text-lg font-bold text-gray-800'>{tpl.title}</h3>
                <p className='mt-2 text-sm text-gray-400'>{tpl.description}</p>
                <div className='mt-4 flex items-center text-xs font-bold text-orange-500 opacity-0 group-hover:opacity-100'>
                  USE THIS TEMPLATE{' '}
                  <IoCheckmarkCircle className='ml-1 text-lg' />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* BƯỚC 2: ĐIỀN THÔNG TIN (DYNAMIC FORM) */
        <div className='mt-8'>
          <div className='rounded-3xl border border-gray-100 bg-white p-8 shadow-sm'>
            <h2 className='text-xl font-black tracking-tight text-gray-800 uppercase'>
              {selectedTemplate.title}
            </h2>
            <p className='mb-8 text-sm text-gray-400'>
              {selectedTemplate.description}
            </p>

            <form onSubmit={handleSubmit} className='space-y-6'>
              {selectedTemplate.questions.map(q => (
                <div key={q.id} className='flex flex-col gap-2'>
                  <label className='text-sm font-bold text-gray-700'>
                    {q.question}{' '}
                    {q.required && <span className='text-red-500'>*</span>}
                  </label>

                  {/* Render theo type của question */}
                  {q.type === 'TEXT' && (
                    <input
                      type='text'
                      required={q.required}
                      className='rounded-xl border border-gray-200 p-3 focus:border-orange-500 focus:outline-none'
                      onChange={e => handleInputChange(q.id, e.target.value)}
                    />
                  )}

                  {q.type === 'NUMBER' && (
                    <input
                      type='number'
                      required={q.required}
                      className='rounded-xl border border-gray-200 p-3 focus:border-orange-500 focus:outline-none'
                      onChange={e => handleInputChange(q.id, e.target.value)}
                    />
                  )}

                  {q.type === 'MULTIPLE_CHOICE' && (
                    <select
                      required={q.required}
                      className='rounded-xl border border-gray-200 p-3 focus:border-orange-500 focus:outline-none'
                      onChange={e => handleInputChange(q.id, e.target.value)}
                    >
                      <option value=''>Select an option</option>
                      {q.options?.map(opt => (
                        <option key={opt} value={opt}>
                          {opt.trim()}
                        </option>
                      ))}
                    </select>
                  )}

                  {q.type === 'CHECKBOX' && (
                    <div className='grid grid-cols-2 gap-2'>
                      {q.options?.map(opt => (
                        <label
                          key={opt}
                          className='flex items-center gap-2 text-sm text-gray-600'
                        >
                          <input
                            type='checkbox'
                            className='accent-orange-500'
                            onChange={e => {
                              const currentVal = formData[q.id] || [];
                              const newVal = e.target.checked
                                ? [...currentVal, opt]
                                : currentVal.filter(v => v !== opt);
                              handleInputChange(q.id, newVal);
                            }}
                          />
                          {opt.trim()}
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              <button
                type='submit'
                disabled={submitting}
                className='w-full rounded-2xl bg-orange-500 py-4 font-bold text-white shadow-lg shadow-orange-100 transition-all hover:bg-orange-600 active:scale-95 disabled:bg-gray-300'
              >
                {submitting ? 'SUBMITTING...' : 'SUBMIT REPORT'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
