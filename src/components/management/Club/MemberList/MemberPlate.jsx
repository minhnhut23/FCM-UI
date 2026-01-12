import { useEffect, useRef, useState } from 'react';
import { IoCaretDown } from 'react-icons/io5';
import { RiVipCrownFill } from 'react-icons/ri';
import { userService } from '../../../../services/userService';
import Avatar from '../../../common/Frame/Avatar';

export default function MemberPlate({
  student, // { id, name, code, avatar, role }
  onChangePosition, // (id, newRole) => void
  onKickOut, // (id) => void
}) {
  const [studentInfo, setStudentInfo] = useState(student);

  const [menuOpen, setMenuOpen] = useState(false);
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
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

  // --- LOGIC GIỮ NGUYÊN ---
  useEffect(() => {
    const onDocClick = e => {
      if (!menuOpen) return;
      const menuEl = menuRef.current;
      const btnEl = btnRef.current;
      if (
        menuEl &&
        btnEl &&
        !menuEl.contains(e.target) &&
        !btnEl.contains(e.target)
      ) {
        setMenuOpen(false);
        setRoleMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [menuOpen]);

  useEffect(() => {
    const fetchAvatar = async () => {
      if (!student?.userId) return;
      try {
        const response = await userService.getUserById(student.userId);
        const userData = response?.data || response;
        setStudentInfo(userData);
      } catch (error) {
        console.error('Lỗi khi lấy thông tin user:', error);
      }
    };
    fetchAvatar();
  }, [student?.userId]);

  const getAvailableRoles = currentRole => {
    const allRoles = ['president', 'vice president', 'treasurer', 'member'];
    if (!currentRole || currentRole === 'member') {
      return ['president', 'vice president', 'treasurer'];
    }
    return allRoles.filter(r => r !== currentRole);
  };

  const confirmExpulsion = () => {
    onKickOut(student.id);
    setShowConfirm(false);
  };

  return (
    <div className='relative flex w-full items-center justify-between gap-3 rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:shadow-md'>
      {/* Student info */}
      <div className='flex min-w-0 items-center gap-4'>
        {/* Fix cứng kích thước Avatar bằng div bao ngoài và flex-shrink-0 */}
        <div className='h-12 w-12 flex-shrink-0'>
          <Avatar src={studentInfo?.avatarURL} onClick={() => {}} />
        </div>

        <div className='flex min-w-0 flex-col'>
          {/* Dòng 1: Tên (Sử dụng truncate để xử lý tên quá dài) */}
          <h3 className='text-md truncate font-bold text-gray-900'>
            {student.name}
          </h3>

          {/* Dòng 2: Role + Icon Vương miện (Để ngang nhau) */}
          <div className='flex items-center gap-1.5'>
            {student.role && student.role !== 'member' && (
              <RiVipCrownFill
                className={`${roleColors[student.role] ?? ''} flex-shrink-0 text-base`}
              />
            )}
            <p className='text-sm font-medium text-gray-600'>
              {roleLabels[student.role] || student.role}
            </p>
          </div>

          {/* Dòng 3: Mã số */}
          <span className='mt-0.5 text-xs font-medium text-gray-400'>
            {student.code}
          </span>
        </div>
      </div>

      {/* Dropdown menu button */}
      <div className='relative flex-shrink-0'>
        <button
          ref={btnRef}
          className={`flex h-9 w-9 items-center justify-center rounded-full transition-all duration-200 active:scale-90 ${
            menuOpen
              ? 'bg-orange-50 text-orange-500'
              : 'bg-transparent text-gray-400 hover:bg-gray-100'
          }`}
          onClick={() => setMenuOpen(v => !v)}
        >
          <IoCaretDown
            className={`h-5 w-5 transition-transform duration-200 ${menuOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {menuOpen && (
          <div
            ref={menuRef}
            className='absolute right-0 z-10 mt-2 w-48 rounded-lg border border-gray-100 bg-white py-1 shadow-xl'
          >
            <div className='relative'>
              <button
                className='flex w-full items-center justify-between px-4 py-2.5 text-left text-sm font-medium text-gray-700 hover:bg-gray-50'
                onClick={() => setRoleMenuOpen(v => !v)}
              >
                Change position
                <IoCaretDown
                  className={`h-3 w-3 transition-transform duration-200 ${roleMenuOpen ? '-rotate-90' : ''}`}
                />
              </button>

              {roleMenuOpen && (
                <div className='absolute top-0 right-full mr-1 w-40 rounded-lg border border-gray-100 bg-white py-1 shadow-lg'>
                  {getAvailableRoles(student.role).map(role => (
                    <button
                      key={role}
                      className='w-full px-4 py-2 text-left text-sm text-gray-600 capitalize hover:bg-orange-50 hover:text-orange-600'
                      onClick={() => {
                        setMenuOpen(false);
                        setRoleMenuOpen(false);
                        onChangePosition(student.id, role);
                      }}
                    >
                      {roleLabels[role] || role}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              className='w-full px-4 py-2.5 text-left text-sm font-semibold text-red-500 hover:bg-red-50'
              onClick={() => {
                setMenuOpen(false);
                setShowConfirm(true);
              }}
            >
              Expel member
            </button>
          </div>
        )}
      </div>

      {/* Warning Popup (UI sạch hơn) */}
      {showConfirm && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm'>
          <div className='animate-in fade-in zoom-in w-[380px] rounded-2xl bg-white p-6 shadow-2xl duration-200'>
            <h2 className='text-lg font-bold text-gray-900'>
              Confirm Expulsion
            </h2>
            <p className='mt-2 text-sm leading-relaxed text-gray-600'>
              Are you sure you want to expel <strong>{student.name}</strong>{' '}
              from the club? This action cannot be undone.
            </p>
            <div className='mt-6 flex justify-end gap-3'>
              <button
                className='rounded-xl bg-gray-100 px-4 py-2 text-sm font-bold text-gray-600 transition-colors hover:bg-gray-200'
                onClick={() => setShowConfirm(false)}
              >
                Cancel
              </button>
              <button
                className='rounded-xl bg-red-500 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-red-100 transition-colors hover:bg-red-600'
                onClick={confirmExpulsion}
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
