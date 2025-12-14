// File: MemberPlate.jsx

import { useEffect, useRef, useState } from 'react';
import { IoCaretDown } from 'react-icons/io5';
import { RiVipCrownFill } from 'react-icons/ri';

export default function MemberPlate({
  student, // { id, name, code, avatar, role }
  onChangePosition, // (id, newRole) => void
  onKickOut, // (id) => void
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false); // warning popup
  // const [showSuccess, setShowSuccess] = useState(false); // Removed: Success toast is now handled by the parent component (ClubMember)
  const menuRef = useRef(null);
  const btnRef = useRef(null);

  const roleColors = {
    president: 'text-red-600', // Màu icon (và chữ) theo hình ảnh bạn cung cấp
    'vice president': 'text-blue-600', // Phải dùng key là 'vice president'
    treasurer: 'text-green-600',
    member: 'text-gray-500', // Thêm màu cho thành viên thường
  };

  // Label hiển thị (Cũng dùng để hiển thị Vai trò bên dưới tên)
  const roleLabels = {
    president: 'President',
    'vice president': 'Vice President', // Sửa label có khoảng trắng
    treasurer: 'Treasurer',
    member: 'Member',
  };

  // Close menus when clicking outside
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

  // Role options logic
  const getAvailableRoles = currentRole => {
    const allRoles = ['president', 'vice president', 'treasurer', 'member']; // Cập nhật role
    if (!currentRole || currentRole === 'member') {
      return ['president', 'vice president', 'treasurer']; // Cập nhật role
    }
    return allRoles.filter(r => r !== currentRole);
  };

  const confirmExpulsion = () => {
    onKickOut(student.id);
    setShowConfirm(false);
    // Loại bỏ setShowSuccess(true) ở đây vì success toast được xử lý ở ClubMember.jsx
  };

  return (
    <div className='relative flex w-full items-center justify-between gap-3 rounded-lg border border-gray-100 bg-white p-6 shadow-sm transition-all hover:shadow-md'>
      {/* Student info */}
      <div className='flex items-center gap-3'>
        <img
          src={student.avatar}
          alt='Avatar'
          className='h-12 w-12 rounded-full border border-gray-200 shadow-sm'
        />
        <div className='flex flex-col'>
          {/* Dòng 1: Tên + Vương miện */}
          <p className='text-md flex items-center gap-2 font-semibold'>
            {student.name}
            {student.role && student.role !== 'member' && (
              <RiVipCrownFill
                className={`${roleColors[student.role] ?? ''} text-lg`}
              />
            )}
          </p>

          {/* Dòng 2: Vai trò */}
          {student.role && (
            <p
              // Cập nhật class: màu chữ của vai trò giờ chỉ dùng màu xám, trừ icon vương miện
              className='text-sm font-medium text-gray-700'
            >
              {roleLabels[student.role] || student.role}
            </p>
          )}

          {/* Dòng 3: Mã số */}
          <span className='mt-0.5 text-xs text-gray-500'>{student.code}</span>
        </div>
      </div>

      {/* Dropdown menu button */}
      <div className='relative'>
        <button
          ref={btnRef}
          className='flex items-center gap-1 bg-transparent px-4 py-2 duration-300 hover:scale-110 active:scale-80'
          onClick={() => setMenuOpen(v => !v)}
        >
          <IoCaretDown
            className={`h-5 w-5 transition-colors duration-100 ${
              menuOpen ? 'text-orange-500' : 'text-gray-700'
            }`}
          />
        </button>

        {menuOpen && (
          <div
            ref={menuRef}
            className='absolute right-0 z-10 mt-2 w-44 rounded-md border border-gray-200 bg-white shadow-lg'
          >
            {/* Change position with nested dropdown */}
            <div className='relative'>
              <button
                className='flex w-full items-center justify-between px-4 py-2 text-left text-sm hover:bg-gray-100'
                onClick={() => setRoleMenuOpen(v => !v)}
              >
                Change position
                <IoCaretDown
                  className={`h-4 w-4 transform transition-transform duration-100 ${
                    roleMenuOpen ? '-rotate-90' : ''
                  }`}
                />
              </button>

              {roleMenuOpen && (
                <div className='absolute top-0 left-full ml-1 w-40 rounded-md border border-gray-200 bg-white shadow-lg'>
                  {getAvailableRoles(student.role).map(role => (
                    <button
                      key={role}
                      className='w-full px-4 py-2 text-left text-sm hover:bg-gray-100'
                      onClick={() => {
                        setMenuOpen(false);
                        setRoleMenuOpen(false);
                        onChangePosition(student.id, role);
                      }}
                    >
                      {roleLabels[role]}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Expel member */}
            <button
              className='w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-gray-100'
              onClick={() => {
                setMenuOpen(false);
                setShowConfirm(true); // show custom popup
              }}
            >
              Expel member
            </button>
          </div>
        )}
      </div>

      {/* Custom warning popup */}
      {showConfirm && (
        <div className='fixed inset-0 z-50 flex items-center justify-center'>
          <div className='w-96 rounded-lg border border-gray-200 bg-white p-6 shadow-lg'>
            <h2 className='text-lg font-semibold text-red-600'>
              Confirm Expulsion
            </h2>
            <p className='mt-2 text-sm text-gray-700'>
              Are you sure you want to expel <strong>{student.name}</strong>{' '}
              from the club?
            </p>
            <div className='mt-4 flex justify-end gap-3'>
              <button
                className='rounded-md border border-gray-200 bg-gray-200 px-4 py-2 text-sm text-gray-600 hover:bg-gray-300'
                onClick={() => setShowConfirm(false)}
              >
                Cancel
              </button>
              <button
                className='rounded-md bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700'
                onClick={confirmExpulsion}
              >
                Yes, expel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success notification */}
    </div>
  );
}
