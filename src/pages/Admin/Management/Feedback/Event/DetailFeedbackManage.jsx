import { useParams } from 'react-router';
import BackButton from '../../../../../components/common/Frame/AttachedItem/BackButton';
import Collapsible from '../../../../../components/common/Frame/AttachedItem/Collapsible';

export default function DetailFeedbackManage() {
  const { id } = useParams();

  // Cập nhật dữ liệu giả lập theo đúng các trường trong ảnh "Club Feedback Form"
  const studentFeedbackDetail = {
    avatar: 'https://i.pravatar.cc/100?img=5',
    name: 'Nguyễn Văn A',
    club: 'IT Club',
    code: 'SE160123',
    // Câu 01: Rate the club from 1 to 5
    clubRating: '3',
    // Câu 02: How do you evaluate club activities?
    activityEvaluation: 'Excellent',
    // Câu 03: What should the club improve?
    improvementFeedback: `Câu lạc bộ nên tổ chức thêm các buổi thực hành thực tế thay vì chỉ ngồi nghe lý thuyết. Cần cải thiện quy trình thông báo lịch họp để thành viên sắp xếp thời gian tốt hơn.`,
    // Câu 04: Do you want to join upcoming club activities?
    joinUpcoming: 'Yes',
  };

  // Helper để hiển thị badge màu sắc cho mức độ đánh giá (Excellent, Good...)
  const renderRatingBadge = rating => {
    const colors = {
      Excellent: 'bg-green-100 text-green-700 border-green-200',
      Good: 'bg-blue-100 text-blue-700 border-blue-200',
      Average: 'bg-yellow-100 text-yellow-700 border-yellow-200',
      Poor: 'bg-red-100 text-red-700 border-red-200',
    };
    return (
      <span
        className={`rounded-full border px-4 py-1.5 text-lg font-bold ${colors[rating] || 'bg-gray-100 text-gray-700'}`}
      >
        {rating}
      </span>
    );
  };

  return (
    <div className='mx-auto max-w-5xl p-4'>
      <BackButton />

      <h1 className='mb-3 pt-8 pb-4 text-2xl font-bold text-gray-800'>
        Feedback Detail
      </h1>

      {/* 🎓 Student Info Plate - GIỮ NGUYÊN CẤU TRÚC */}
      <div className='my-8 rounded-2xl bg-slate-50 p-6 shadow-sm'>
        <div className='flex items-center gap-5'>
          <img
            src={studentFeedbackDetail.avatar}
            alt='Avatar'
            className='h-20 w-20 rounded-full border-2 border-white shadow-md'
          />
          <div className='flex flex-col'>
            <p className='text-xl font-bold text-gray-900'>
              {studentFeedbackDetail.name}
            </p>
            <div className='mt-1 flex items-center gap-2'>
              <span className='rounded bg-blue-600 px-2 py-0.5 text-xs text-white'>
                {studentFeedbackDetail.club}
              </span>
              <span className='text-sm font-medium text-gray-500'>
                ID: {studentFeedbackDetail.code}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className='space-y-10'>
        {/* 01. Rate the club from 1 to 5 */}
        <section>
          <div className='mb-4 flex items-center gap-2'>
            <span className='flex h-6 w-6 items-center justify-center rounded-full bg-slate-200 text-xs font-bold text-slate-600'>
              01
            </span>
            <p className='text-lg font-semibold text-gray-800'>
              Rate the club from 1 to 5
            </p>
          </div>
          <div className='ml-8'>
            <span className='inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-orange-500 bg-orange-50 text-xl font-black text-orange-600 shadow-sm'>
              {studentFeedbackDetail.clubRating}
            </span>
          </div>
        </section>

        {/* 02. How do you evaluate club activities? */}
        <section>
          <div className='mb-4 flex items-center gap-2'>
            <span className='flex h-6 w-6 items-center justify-center rounded-full bg-slate-200 text-xs font-bold text-slate-600'>
              02
            </span>
            <p className='text-lg font-semibold text-gray-800'>
              How do you evaluate club activities?
            </p>
          </div>
          <div className='ml-8'>
            {renderRatingBadge(studentFeedbackDetail.activityEvaluation)}
          </div>
        </section>

        {/* 03. What should the club improve? */}
        <section>
          <div className='mb-4 flex items-center gap-2'>
            <span className='flex h-6 w-6 items-center justify-center rounded-full bg-slate-200 text-xs font-bold text-slate-600'>
              03
            </span>
            <p className='text-lg font-semibold text-gray-800'>
              What should the club improve?
            </p>
          </div>
          <div className='ml-8'>
            <Collapsible text={studentFeedbackDetail.improvementFeedback} />
          </div>
        </section>

        {/* 04. Do you want to join upcoming club activities? */}
        <section>
          <div className='mb-4 flex items-center gap-2'>
            <span className='flex h-6 w-6 items-center justify-center rounded-full bg-slate-200 text-xs font-bold text-slate-600'>
              04
            </span>
            <p className='text-lg font-semibold text-gray-800'>
              Do you want to join upcoming club activities?
            </p>
          </div>
          <div className='ml-8'>
            <span
              className={`rounded-lg border px-4 py-2 font-bold shadow-sm ${
                studentFeedbackDetail.joinUpcoming === 'Yes'
                  ? 'border-green-200 bg-green-50 text-green-700'
                  : 'border-red-200 bg-red-50 text-red-700'
              }`}
            >
              {studentFeedbackDetail.joinUpcoming}
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
