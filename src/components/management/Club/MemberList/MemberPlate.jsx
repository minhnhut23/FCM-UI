import { useEffect, useRef, useState } from 'react';
import { IoCaretDown } from 'react-icons/io5';
import { RiVipCrownFill } from 'react-icons/ri';
import Avatar from '../../../common/Frame/Avatar';

export default function MemberPlate({ student, onChangePosition, onKickOut }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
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
                className={`${roleColors[student.role]} flex-shrink-0 text-base`}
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

      {/* Dropdown Menu - CHỈ HIỆN NẾU LÀ PRESIDENT */}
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
              {/* Option 1: Chuyển trang để Request đổi Role */}
              {onChangePosition && (
                <button
                  className='w-full px-4 py-2.5 text-left text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-orange-600'
                  onClick={() => {
                    setMenuOpen(false);
                    onChangePosition(); // Hàm này sẽ navigate sang trang Request
                  }}
                >
                  Change role
                </button>
              )}

              {/* Option 2: Đuổi thành viên (hiện confirm) */}
              {onKickOut && (
                <button
                  className='w-full px-4 py-2.5 text-left text-sm font-semibold text-red-500 hover:bg-red-50'
                  onClick={() => {
                    setMenuOpen(false);
                    setShowConfirm(true);
                  }}
                >
                  Expel member
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Popup xác nhận Expel */}
      {showConfirm && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm'>
          <div className='w-[380px] rounded-2xl bg-white p-6 shadow-2xl'>
            <h2 className='text-lg font-bold text-gray-900'>
              Confirm Expulsion
            </h2>
            <p className='mt-2 text-sm text-gray-600'>
              Are you sure you want to expel <strong>{student.name}</strong>?
            </p>
            <div className='mt-6 flex justify-end gap-3'>
              <button
                className='rounded-xl bg-gray-100 px-4 py-2 text-sm font-bold'
                onClick={() => setShowConfirm(false)}
              >
                Cancel
              </button>
              <button
                className='rounded-xl bg-red-500 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-red-100'
                onClick={() => {
                  onKickOut(student.id);
                  setShowConfirm(false);
                }}
              >
                Yes, expel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
