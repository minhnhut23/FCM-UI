import { useEffect, useState } from 'react';
import { IoStar, IoStarHalf, IoStarOutline } from 'react-icons/io5';
import { useParams } from 'react-router';
import Collapsible from '../../../../components/common/Frame/AttachedItem/Collapsible';
import EditSaveButton from '../../../../components/common/Frame/AttachedItem/EditSaveButton';
import RollbackButton from '../../../../components/common/Frame/AttachedItem/RollbackButton';
import { feedbackService } from '../../../../services/feedbackService';

export default function DetailFeedbackManage() {
  const { id } = useParams();

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [rating, setRating] = useState(null);
  const [comment, setComment] = useState('');
  const [student, setStudent] = useState({
    avatar: '',
    name: '',
    club: '',
    code: '',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    feedbackService
      .getFeedbackDetail(id)
      .then(data => {
        // Giả định backend trả về { rating, comment, student: { avatar, name, club, code } }
        setRating(data.rating ?? null);
        setComment(data.comment ?? '');
        setStudent(
          data.student ?? { avatar: '', name: '', club: '', code: '' }
        );
        setError(null);
      })
      .catch(() => {
        setError('Không tìm thấy feedback hoặc có lỗi khi tải dữ liệu.');
      })
      .finally(() => setLoading(false));
  }, [id]);
  const handleToggleEdit = async () => {
    if (isEditing) {
      // When clicking "Save"
      setIsSaving(true);

      try {
        // Simulate API call or replace with your real save logic
        await new Promise(resolve => setTimeout(resolve, 1500));

        console.log('Saved rating:', rating);
        console.log('Saved comment:', comment);
      } finally {
        setIsSaving(false);
        setIsEditing(false); // exit edit mode after saving
      }
    } else {
      // When clicking "Edit"
      setIsEditing(true);
    }
  };

  const renderStars = ratingValue => {
    const fullStars = Math.floor(ratingValue);
    const hasHalfStar = ratingValue % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    return (
      <div className='flex gap-1 text-yellow-500'>
        {[...Array(fullStars)].map((_, i) => (
          <IoStar key={`full-${i}`} />
        ))}
        {hasHalfStar && <IoStarHalf key='half' />}
        {[...Array(emptyStars)].map((_, i) => (
          <IoStarOutline key={`empty-${i}`} />
        ))}
      </div>
    );
  };

  if (loading) {
    return <div className='p-4 text-center'>Đang tải dữ liệu feedback...</div>;
  }
  if (error) {
    return <div className='p-4 text-center text-red-500'>{error}</div>;
  }

  return (
    <div className='p-4'>
      <RollbackButton
        onClick={() => (window.location.href = '/event/feedback')}
        label='Back to feedback list'
      />
      <h1 className='mb-3 px-2 py-3 text-2xl font-semibold text-gray-800'>
        Feedback Detail Page
      </h1>

      {/* 🎓 Student Info Plate */}
      <div className='my-6 flex items-center justify-between gap-4 rounded-xl'>
        <div className='flex items-center gap-4'>
          <img
            src={student.avatar}
            alt='Avatar'
            className='h-20 w-20 rounded-full border border-gray-300 shadow-sm'
          />
          <div className='flex flex-col'>
            <p className='text-lg font-semibold text-gray-800'>
              {student.name} - {student.club}
            </p>
            <span className='text-sm text-gray-500'>{student.code}</span>
          </div>
        </div>
        <EditSaveButton
          isEditing={isEditing}
          isSaving={isSaving}
          onToggle={handleToggleEdit}
        />
      </div>

      {/* ⭐ Feedback Ratings */}
      <div className='space-y-8'>
        <div>
          <p className='mb-3 text-lg font-semibold text-gray-700'>
            How satisfied are you with the organization of the event?
          </p>
          <div className='flex gap-1 text-3xl text-yellow-500'>
            {isEditing ? (
              [...Array(3)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setRating(i + 1)}
                  className='m-0 cursor-pointer border-none bg-transparent p-0'
                >
                  {i + 1 <= rating ? <IoStar /> : <IoStarOutline />}
                </button>
              ))
            ) : (
              <div className='flex gap-1'>
                {[...Array(rating)].map((_, i) => (
                  <IoStar key={`full-${i}`} />
                ))}
                {[...Array(3 - rating)].map((_, i) => (
                  <IoStarOutline key={`empty-${i}`} />
                ))}
              </div>
            )}
          </div>
          {/* hiển thị nhãn tương ứng */}
          {!isEditing && rating && (
            <p className='mt-2 text-sm text-gray-600'>
              {rating === 1 && 'Good'}
              {rating === 2 && 'Satisfactory'}
              {rating === 3 && 'Poor'}
            </p>
          )}
        </div>

        {/* ➕ Câu hỏi mới */}
        <div>
          <p className='mb-3 text-lg font-semibold text-gray-700'>
            Which event would you like to see next?
          </p>
          <div className='flex flex-col gap-2'>
            {['Teambuilding', 'Workshop', 'Talkshow'].map(option => (
              <label key={option} className='flex items-center gap-2'>
                <input
                  type='radio'
                  name='nextEvent'
                  value={option}
                  checked={comment === option}
                  onChange={() => setComment(option)}
                  disabled={!isEditing}
                />
                {option}
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* 📝 Student Feedback Text */}
      <div className='mt-8'>
        <p className='mb-3 text-lg font-semibold text-gray-700'>Others:</p>
        {isEditing ? (
          <textarea
            value={comment}
            onChange={e => setComment(e.target.value)}
            className='w-full rounded-lg border border-gray-300 bg-gray-100 p-2'
            rows={6}
          />
        ) : (
          <Collapsible text={comment} />
        )}
      </div>
    </div>
  );
}
