import { useEffect, useRef, useState } from 'react';
import { IoCaretDown } from 'react-icons/io5';
import { RiVipCrownFill } from 'react-icons/ri';
import { userService } from '../../../../services/userService';
import ReasonPopup from '../../../club/ReasonPopup';
import Avatar from '../../../common/Frame/Avatar';

// Assuming your API service is imported like this:
// import { getUserById } from '../../../services/userService';

export default function MemberPlate({ student, onChangePosition, onKickOut }) {
  const [studentInfo, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showKickPopup, setShowKickPopup] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const menuRef = useRef(null);
  const btnRef = useRef(null);

  // 1. Fetch User Data on Mount
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoading(true);
        const data = await userService.getUserById(student.userId);
        setStudent(data);
      } catch (error) {
        console.error('Failed to fetch user:', error);
      } finally {
        setLoading(false);
      }
    };

    if (student) fetchUserData();
  }, [student]);

  // Logic to close menu when clicking outside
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

  const handleConfirmKick = async reason => {
    setIsSubmitting(true);
    try {
      await onKickOut(reason);
      setShowKickPopup(false);
    } catch (error) {
      console.error('Kick failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading)
    return <div className='h-24 animate-pulse rounded-xl bg-gray-50 p-5'></div>;
  if (!student) return null;

  return (
    <div className='relative flex w-full items-center justify-between gap-3 rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:shadow-md'>
      <div className='flex min-w-0 items-center gap-4'>
        <div className='h-12 w-12 flex-shrink-0'>
          <Avatar src={studentInfo.avatarURL} onClick={() => {}} />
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
