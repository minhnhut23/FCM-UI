import { ArrowLeft } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { clubService } from '../../../../services/clubService'; // Import service mới
import { feedbackService } from '../../../../services/feedbackService';

export default function ClubFeedback() {
  const navigate = useNavigate();
  // Lấy clubId từ URL (đã được định nghĩa trong route là :clubId)
  const { clubId } = useParams();

  const [formData, setFormData] = useState(null);
  const [answers, setAnswers] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Gọi API lấy form khảo sát
  useEffect(() => {
    const fetchFeedbackForm = async () => {
      try {
        // Sử dụng hàm mới từ service
        const response = await feedbackService.getClubFeedbackTemplate();

        if (response && response.questions) {
          setFormData(response);

          // Khởi tạo answers rỗng cho mỗi câu hỏi
          const initialAnswers = {};
          response.questions.forEach(q => {
            initialAnswers[q.id] = '';
          });
          setAnswers(initialAnswers);
        } else {
          setFormData(null);
        }
      } catch (error) {
        console.error('Lỗi khi tải form khảo sát:', error);
        setFormData(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchFeedbackForm();
  }, [clubId]);

  // Xử lý thay đổi câu trả lời
  const handleAnswerChange = (questionId, value) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value,
    }));
  };

  // Submit form
  const handleSubmit = async e => {
    e.preventDefault();
    setIsSubmitting(true);

    // Chuẩn bị payload gửi lên server
    const payload = {
      formId: formData.id,
      clubId: clubId,
      answers: Object.entries(answers).map(([questionId, answer]) => ({
        questionId,
        answer,
      })),
    };

    // Tùy chọn: Thêm validation bắt buộc
    const requiredQuestions = formData.questions.filter(q => q.isRequired);
    const isMissingAnswer = requiredQuestions.some(q => !answers[q.id]);

    if (isMissingAnswer) {
      alert('Vui lòng trả lời tất cả các câu hỏi bắt buộc!');
      setIsSubmitting(false);
      return;
    }

    try {
      // ✅ Sử dụng hàm submit mới từ service
      await clubService.submitClubFeedback(payload);

      alert('Cảm ơn bạn đã tham gia khảo sát! Dữ liệu đã được gửi.');

      navigate(-1);
    } catch (error) {
      console.error('Lỗi khi gửi khảo sát:', error);
      alert('Có lỗi xảy ra trong quá trình gửi. Vui lòng thử lại! ');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  // Loading state
  if (isLoading) {
    return (
      <div className='flex min-h-[300px] items-center justify-center'>
        <p className='text-gray-500'>Đang tải khảo sát... </p>
      </div>
    );
  }

  // Error state (Không có form hoặc tải thất bại)
  if (!formData) {
    return (
      <div className='flex min-h-[300px] items-center justify-center'>
        <p className='text-red-500'>
          Không thể tải form khảo sát hoặc form không tồn tại.{' '}
        </p>
      </div>
    );
  }

  return (
    <div className='p-4 sm:p-6'>
      {/* Back button */}
      <button
        onClick={handleBack}
        className='mb-4 flex items-center gap-1 text-sm text-blue-600 hover:underline'
      >
        <ArrowLeft size={16} />
        <span>Quay lại</span>
      </button>

      {/* Header */}
      <div className='mb-6'>
        <h1 className='text-xl font-semibold text-gray-800'>
          {formData.title}
        </h1>
        <p className='mt-1 text-sm text-gray-500'>{formData.description}</p>
        <p className='mt-1 text-xs text-gray-400'>[ID Câu lạc bộ: {clubId}]</p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className='space-y-6'>
        {formData.questions
          .sort((a, b) => a.orderIndex - b.orderIndex)
          .map(question => (
            <div
              key={question.id}
              className='rounded-lg border border-gray-200 bg-white p-4 shadow-sm'
            >
              {/* Câu hỏi */}
              <p className='mb-3 font-medium text-gray-800'>
                {question.orderIndex}. {question.question}
                {question.isRequired && (
                  <span className='text-red-500'> *</span>
                )}
              </p>

              {/* MULTIPLE_CHOICE (Radio buttons) */}
              {question.type === 'MULTIPLE_CHOICE' && (
                <div className='space-y-2'>
                  {question.options.map((option, index) => (
                    <label
                      key={index}
                      className='flex cursor-pointer items-center gap-3 rounded-lg border border-gray-200 p-3 transition-colors hover:bg-gray-50'
                    >
                      <input
                        type='radio'
                        name={`question-${question.id}`}
                        value={option}
                        checked={answers[question.id] === option}
                        onChange={() => handleAnswerChange(question.id, option)}
                        className='h-4 w-4 text-blue-600'
                      />
                      <span className='text-sm text-gray-700'>{option}</span>
                    </label>
                  ))}
                </div>
              )}

              {/* TEXT (Textarea) */}
              {question.type === 'TEXT' && (
                <textarea
                  value={answers[question.id] || ''}
                  onChange={e =>
                    handleAnswerChange(question.id, e.target.value)
                  }
                  rows={4}
                  placeholder='Nhập câu trả lời của bạn...'
                  className='w-full resize-none rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm transition-colors outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-100'
                />
              )}
            </div>
          ))}

        {/* Submit Button */}
        <div className='flex justify-center pt-4'>
          <button
            type='submit'
            disabled={isSubmitting}
            className='min-w-[200px] rounded-full bg-gray-800 px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-900 disabled:cursor-not-allowed disabled:opacity-50'
          >
            {isSubmitting ? 'Đang gửi...' : 'Gửi khảo sát'}
          </button>
        </div>
      </form>
    </div>
  );
}
