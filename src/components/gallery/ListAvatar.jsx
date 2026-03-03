import { useEffect, useState } from 'react';
import { IoPerson } from 'react-icons/io5';
import { clubService } from '../../services/clubService';
import { userService } from '../../services/userService';

export default function ListAvatar({ clubId }) {
  const [avatars, setAvatars] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!clubId) return;

    const loadMemberDetails = async () => {
      try {
        setIsLoading(true);

        // 1. Lấy danh sách thành viên từ Club (trả về mảng có userId)
        const response = await clubService.fetchClubMembers(clubId, 0, 5);
        // Đảm bảo lấy đúng mảng dữ liệu dù Backend trả về Pageable hay Array
        const rawData =
          response.content || (Array.isArray(response) ? response : []);

        // Ép chỉ lấy đúng 5 người đầu tiên tại Frontend
        const memberList = rawData.slice(0, 5);

        // 2. Gọi đồng thời nhiều API getUserById để lấy thông tin chi tiết
        const userDetails = await Promise.all(
          memberList.map(async member => {
            try {
              // Gọi API chi tiết của từng User bằng userId
              const user = await userService.getUserById(member.userId);
              return user.avatarURL || '';
            } catch (err) {
              console.error(`Failed to fetch user ${member.userId}`, err);
              return ''; // Trả về chuỗi rỗng nếu một user bị lỗi
            }
          })
        );

        setAvatars(userDetails);
      } catch (error) {
        console.error('Error loading members or users:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadMemberDetails();
  }, [clubId]);
  if (isLoading)
    return <div className='h-7 w-20 animate-pulse rounded-full bg-slate-100' />;

  return (
    <div className='mr-2'>
      <div className='flex -space-x-3'>
        {avatars.length > 0 ? (
          avatars.map((url, index) => (
            <div
              key={index}
              className='flex h-7 w-7 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-slate-100 shadow-sm'
            >
              {url ? (
                <img
                  src={url}
                  alt={`Member ${index + 1}`}
                  className='h-full w-full object-cover'
                />
              ) : (
                <IoPerson className='mt-0.5 h-7 w-7 translate-y-1 text-slate-400' />
              )}
            </div>
          ))
        ) : (
          <div className='text-[10px] text-slate-400 italic'>No members</div>
        )}
      </div>
    </div>
  );
}
