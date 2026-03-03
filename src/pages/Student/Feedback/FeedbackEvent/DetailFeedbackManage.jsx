import { useEffect, useState } from 'react';
import { FaUser } from 'react-icons/fa';
import { useNavigate, useParams } from 'react-router';
import BackButton from '../../../../components/common/Frame/AttachedItem/BackButton';
import Collapsible from '../../../../components/common/Frame/AttachedItem/Collapsible';
import { feedbackService } from '../../../../services/feedbackService';
import { userService } from '../../../../services/userService';

export default function DetailFeedbackManage() {
  const { event, id, user } = useParams();
  const navigate = useNavigate();
  const [feedbackData, setFeedbackData] = useState(null);
  const [userData, setUserData] = useState(null);
  const [formQuestions, setFormQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetail = async () => {
      setLoading(true);
      try {
        // Lấy dữ liệu câu trả lời và thông tin user
        const response = await feedbackService.getFeedbackDetail(id, user);
        setFeedbackData(response);

        // Lấy cấu trúc câu hỏi để map Title
        const formResponse = await feedbackService.getEventFeedbackForm(event);
        setFormQuestions(formResponse.questions || []);
        const userResponse = await userService.getUserById(response.userId);
        setUserData(userResponse);
        setError(null);
      } catch (err) {
        setError('Không tìm thấy dữ liệu feedback.');
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id, user, event]);

  if (loading)
    return <div className='p-10 text-center text-gray-400'>Loading...</div>;
  if (error)
    return <div className='p-10 text-center text-red-500'>{error}</div>;

  const getQuestionText = qId => {
    const question = formQuestions.find(q => q.id === qId);
    return question ? question.question : 'Question';
  };

  return (
    <div className='mx-auto min-h-screen max-w-5xl bg-white p-6 antialiased'>
      <BackButton />

      <h1 className='mt-4 mb-10 text-2xl font-extrabold text-[#1e293b]'>
        Feedback Detail
      </h1>

      {/* 👤 User Profile Section */}
      <div className='mb-14 flex items-center gap-6 rounded-2xl border border-gray-100 bg-[#f8fafc] p-8 shadow-sm'>
        <div className='h-32 w-32 items-center justify-center overflow-hidden rounded-full border border-gray-300 bg-gray-100'>
          {userData.avatarURL ? (
            <img
              src={userData?.avatarURL}
              alt='avatar'
              className='h-32 w-32 rounded-full object-cover'
            />
          ) : (
            <div className='flex h-32 w-32 items-center justify-center bg-gray-200 text-sm text-gray-500'>
              <FaUser size={70} />
            </div>
          )}
        </div>
        <div className='space-y-1'>
          <h2 className='text-2xl font-bold text-gray-900'>
            {userData?.name || 'Nguyễn Văn A'}
          </h2>
          <div className='flex items-center gap-3'>
            <span className='text-sm font-medium text-gray-400'>
              ID: {userData?.code || 'SE160123'}
            </span>
          </div>
        </div>
      </div>

      {/* 📝 Answers Section */}
      <div className='space-y-14 px-2'>
        {feedbackData?.answers?.map((ans, index) => {
          const questionText = getQuestionText(ans.questionId);
          const isRating = !isNaN(ans.value) && ans.value.length < 3;

          return (
            <div key={ans.id} className='relative pl-12'>
              {/* Index Number */}
              <span className='absolute top-0 left-0 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-[12px] font-bold text-slate-400'>
                {String(index + 1).padStart(2, '0')}
              </span>

              {/* Question Text */}
              <h3 className='mb-5 text-[17px] leading-relaxed font-bold text-slate-800'>
                {questionText}
              </h3>

              {/* Answer Content */}
              <div className='flex flex-wrap gap-3'>
                {isRating ? (
                  // Hiển thị Rating hình tròn cam
                  <div className='flex h-12 w-12 items-center justify-center rounded-full border-2 border-orange-500 bg-white text-xl font-black text-orange-600'>
                    {ans.value}
                  </div>
                ) : ans.value.length < 25 ? (
                  // Hiển thị Badge (nhãn) xanh cho câu trả lời ngắn
                  <span
                    className={`rounded-full px-5 py-2 text-sm font-bold shadow-sm ring-1 ${
                      ans.value === 'Excellent' || ans.value === 'Yes'
                        ? 'bg-green-50 text-green-600 ring-green-100'
                        : 'bg-blue-50 text-blue-600 ring-blue-100'
                    }`}
                  >
                    {ans.value}
                  </span>
                ) : (
                  // Hiển thị đoạn văn dài với Collapsible
                  <div className='w-full rounded-xl border border-slate-100 bg-slate-50 p-1'>
                    <Collapsible text={ans.value} />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
