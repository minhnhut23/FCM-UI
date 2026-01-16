import { useEffect, useRef, useState } from 'react';
import { IoCaretDown } from 'react-icons/io5';
import { RiVipCrownFill } from 'react-icons/ri';
import ReasonPopup from '../../../club/ReasonPopup';
import Avatar from '../../../common/Frame/Avatar';

export default function MemberPlate({ student, onChangePosition, onKickOut }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showKickPopup, setShowKickPopup] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const menuRef = useRef(null);
  const btnRef = useRef(null);

  const roleColors = {
    president: 'text-red-600',
    'vice president': 'text-blue-600',
    treasurer: 'text-green-600',
    member: 'text-gray-500',
  };

  const roleLabels = {
    president: 'President',
    'vice president': 'Vice President',
    treasurer: 'Treasurer',
    member: 'Member',
  };

  // Logic đóng menu khi click ngoài
  useEffect(() => {
    const onDocClick = e => {
      if (!menuOpen) return;
      if (
        menuRef.current &&
        btnRef.current &&
        !menuRef.current.contains(e.target) &&
        !btnRef.current.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [menuOpen]);

  // Hàm xử lý Kick thông qua API
  const handleConfirmKick = async reason => {
    setIsSubmitting(true);
    try {
      // Gọi prop onKickOut được truyền từ cha
      // Ở trang cha ta đã định nghĩa onKickOut là: (reason) => handleKickMember(id, reason)
      await onKickOut(reason);

      setShowKickPopup(false); // Đóng popup nếu thành công
    } catch (error) {
      // Nếu API lỗi, popup vẫn mở để người dùng biết
      console.error('Kick failed in component:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className='relative flex w-full items-center justify-between gap-3 rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:shadow-md'>
      <div className='flex min-w-0 items-center gap-4'>
        <div className='h-12 w-12 flex-shrink-0'>
          <Avatar src={student.avatar} onClick={() => {}} />
        </div>
        <div className='flex min-w-0 flex-col'>
          <h3 className='text-md truncate font-bold text-gray-900'>
            {student.name}
          </h3>
          <div className='flex items-center gap-1.5'>
            {student.role && student.role !== 'member' && (
              <RiVipCrownFill
                className={`${roleColors[student.role] || 'text-gray-400'} flex-shrink-0 text-base`}
              />
            )}
            <p className='text-sm font-medium text-gray-600'>
              {roleLabels[student.role] || student.role}
            </p>
          </div>
          <span className='mt-0.5 text-xs font-medium text-gray-400'>
            {student.code}
          </span>
        </div>
      </div>

      {/* Dropdown Menu */}
      {(onChangePosition || onKickOut) && (
        <div className='relative flex-shrink-0'>
          <button
            ref={btnRef}
            onClick={() => setMenuOpen(!menuOpen)}
            className={`flex h-9 w-9 items-center justify-center rounded-full transition-all ${
              menuOpen
                ? 'bg-orange-50 text-orange-500'
                : 'bg-transparent text-gray-400 hover:bg-gray-100'
            }`}
          >
            <IoCaretDown
              className={`h-5 w-5 transition-transform ${menuOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {menuOpen && (
            <div
              ref={menuRef}
              className='absolute right-0 z-10 mt-2 w-48 rounded-lg border border-gray-100 bg-white py-1 shadow-xl'
            >
              {onChangePosition && (
                <button
                  className='w-full px-4 py-2.5 text-left text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-orange-600'
                  onClick={() => {
                    setMenuOpen(false);
                    onChangePosition();
                  }}
                >
                  Change role
                </button>
              )}

              {onKickOut && (
                <button
                  className='w-full px-4 py-2.5 text-left text-sm font-semibold text-red-500 hover:bg-red-50'
                  onClick={() => {
                    setMenuOpen(false);
                    setShowKickPopup(true);
                  }}
                >
                  Kick member
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Popup nhập lý do Kick */}
      <ReasonPopup
        show={showKickPopup}
        onClose={() => setShowKickPopup(false)}
        onConfirm={handleConfirmKick}
        isSubmitting={isSubmitting}
        title='Kick Member'
        description={`Are you sure you want to kick ${student.name} from the club? This action cannot be undone.`}
        placeholder='e.g., Low participation, violated club rules...'
        confirmText='Kick Member'
        confirmColor='bg-red-500'
      />
    </div>
  );
}
