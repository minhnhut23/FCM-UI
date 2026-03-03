import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { userService } from '../../../services/userService';
import Avatar from '../../common/Frame/Avatar';

export default function FeedbackTicket({ item, onDetailClick }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const userId = item?.userId;

  useEffect(() => {
    const fetchUserDetail = async () => {
      if (!userId) {
        setLoading(false);
        return;
      }
      try {
        const response = await userService.getUserById(userId);
        setUser(response);
      } catch (error) {
        console.error('Error fetching user:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchUserDetail();
  }, [userId]);

  // Hàm định dạng màu sắc theo text
  const getValueColor = value => {
    const v = value || '';
    if (v.includes('excellent')) return 'text-green-600';
    if (v.includes('good')) return 'text-blue-600';
    if (v.includes('average')) return 'text-orange-500';
    if (v.includes('poor')) return 'text-red-600';
    return 'text-gray-600';
  };

  if (loading)
    return (
      <div className='h-24 w-full animate-pulse rounded-lg bg-gray-50'></div>
    );

  return (
    <div className='flex w-full items-center justify-between gap-3 rounded-lg border border-gray-100 bg-white p-6 shadow-sm transition-all hover:shadow-md'>
      <div className='flex items-center gap-3'>
        <Avatar
          src={user?.avatarURL}
          onClick={() => navigate(`/profile/${userId}`)}
        />

        <div className='flex flex-col'>
          <p
            className='text-md font-semibold text-gray-800 hover:cursor-pointer'
            onClick={() => navigate(`/profile/${userId}`)}
          >
            {user?.name || 'Anonymous Student'}
          </p>
          <span className='text-sm text-gray-500'>{user?.code || 'No ID'}</span>

          {/* CHỈ ĐỔI MÀU CHỮ CỦA VALUE Ở ĐÂY */}
          {item?.answers && item.answers.length > 0 && (
            <p
              className={`mt-1 text-sm font-black tracking-wide uppercase ${getValueColor(item.answers[0].value)}`}
            >
              {item.answers[2].value}
            </p>
          )}
        </div>
      </div>

      <button
        className='rounded-3xl bg-gray-100 px-4 py-2 text-sm font-medium duration-300 hover:bg-blue-800 hover:text-white'
        onClick={onDetailClick}
      >
        Details
      </button>
    </div>
  );
}
