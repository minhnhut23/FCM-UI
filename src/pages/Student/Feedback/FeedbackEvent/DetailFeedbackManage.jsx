import { useState } from 'react';
import { IoStar, IoStarOutline } from 'react-icons/io5';
import { useParams } from 'react-router';
import Collapsible from '../../../../components/common/Frame/Collapsible';
import EditSaveButton from '../../../../components/common/Frame/EditSaveButton';
import RollbackButton from '../../../../components/common/Frame/RollbackButton';

export default function DetailFeedbackManage() {
  const { id } = useParams();
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [rating, setRating] = useState(4.5);
  const [comment, setComment] = useState(
    `Lorem ipsum dolor sit amet, consectetuer adipiscing elit...`
  );
  const student = {
    avatar: 'https://i.pravatar.cc/100?img=5',
    name: 'Tên sinh viên',
    club: 'CLB',
    code: 'CE000000',
  };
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
    const emptyStars = 5 - fullStars;
    return (
      <div className='flex gap-1 text-yellow-400'>
        {[...Array(fullStars)].map((_, i) => (
          <IoStar key={`full-${i}`} />
        ))}
        {[...Array(emptyStars)].map((_, i) => (
          <IoStarOutline key={`empty-${i}`} />
        ))}
      </div>
    );
  };
  return (
    <div className='p-4'>
      <RollbackButton
        onClick={() => (window.location.href = '/event/feedback')}
        label='Back to feedback list'
      />
      <h1 className='mb-3 pt-8 text-2xl font-semibold text-gray-800'>
        Feedback Detail Page
      </h1>
      {/* 🎓 Student Info Plate */}
      <div className='my-6 flex items-center justify-between gap-4'>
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
          <div className='flex gap-1 text-3xl text-yellow-400'>
            {isEditing
              ? [...Array(5)].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setRating(i + 1)}
                    className='m-0 cursor-pointer border-none bg-transparent p-0'
                  >
                    {i + 1 <= rating ? <IoStar /> : <IoStarOutline />}
                  </button>
                ))
              : renderStars(rating)}
          </div>
        </div>
      </div>
      {/* 📝 Student Feedback Text */}
      <div className='mt-8'>
        <p className='mb-3 text-lg font-semibold text-gray-700'>
          Which event would you like to have next?
        </p>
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
      <div className='mt-8'>
        <p className='mb-3 text-lg font-semibold text-gray-700'>Others</p>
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
