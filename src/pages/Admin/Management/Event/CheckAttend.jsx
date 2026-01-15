import { useEffect, useMemo, useState } from 'react';
import { IoSearchOutline } from 'react-icons/io5';
import { useParams } from 'react-router';

import BackButton from '../../../../components/common/Frame/AttachedItem/BackButton';
import PaginationComponent from '../../../../components/common/Frame/AttachedItem/PaginationComponent';

import Avatar from '../../../../components/common/Frame/Avatar';
import { useAuth } from '../../../../hooks/useAuth';
import { useUsersByIds } from '../../../../hooks/useUsersByIds';
import { eventService } from '../../../../services/eventService';
import { userService } from '../../../../services/userService';

const ITEMS_PER_PAGE = 20;

export default function CheckAttend() {
  // ================= ROUTER =================
  const { id } = useParams();

  // ================= STATE =================
  const [participants, setParticipants] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [loadingParticipants, setLoadingParticipants] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const { isAdmin, isStudent } = useAuth();
  // ⏰ giả sử backend đã trả attendanceStartTime
  // Nếu bạn lấy từ API event detail thì set vào đây
  const attendanceStartTime = '2026-01-15T16:00:00Z';

  const isAttendanceOpen = new Date() >= new Date(attendanceStartTime);

  // ================= FETCH CURRENT USER =================
  useEffect(() => {
    userService.getCurrentUser().then(setCurrentUser);
  }, []);

  // ================= FETCH PARTICIPANTS =================
  useEffect(() => {
    async function fetchParticipants() {
      try {
        setLoadingParticipants(true);

        const res = await eventService.getParticipants(id, {
          page: page - 1,
          size: ITEMS_PER_PAGE,
          status: 'JOINED',
        });

        setParticipants(res?.content ?? []);
        setTotalPages(res?.totalPages ?? 0);
      } catch (err) {
        console.error('Fetch participants failed:', err);
      } finally {
        setLoadingParticipants(false);
      }
    }

    if (id) fetchParticipants();
  }, [id, page]);

  // ================= FETCH USERS =================
  const userIds = useMemo(
    () => participants.map(p => p.userId),
    [participants]
  );

  const { usersMap, loading: loadingUsers } = useUsersByIds(userIds);

  // ================= MERGE DATA =================
  const mergedParticipants = useMemo(() => {
    return participants.map(p => ({
      ...p,
      user: usersMap[p.userId],
    }));
  }, [participants, usersMap]);

  // ================= SEARCH =================
  const filteredParticipants = useMemo(() => {
    if (!searchKeyword) return mergedParticipants;

    const keyword = searchKeyword.toLowerCase();
    return mergedParticipants.filter(
      p =>
        p.user?.name?.toLowerCase().includes(keyword) ||
        p.user?.code?.toLowerCase().includes(keyword)
    );
  }, [mergedParticipants, searchKeyword]);

  // ================= SORT (CURRENT USER FIRST) =================
  const sortedParticipants = useMemo(() => {
    if (!currentUser) return filteredParticipants;

    return [...filteredParticipants].sort((a, b) => {
      if (a.user?.id === currentUser.id) return -1;
      if (b.user?.id === currentUser.id) return 1;
      return 0;
    });
  }, [filteredParticipants, currentUser]);

  // ================= TOGGLE ATTENDANCE =================
  const handleToggleAttendance = async participant => {
    if (!isAdmin || !isAttendanceOpen) return;

    const original = participant;

    // Optimistic UI
    setParticipants(prev =>
      prev.map(p =>
        p.id === participant.id
          ? {
              ...p,
              attendedAt: p.attendedAt ? null : new Date().toISOString(),
            }
          : p
      )
    );

    try {
      const updated = await eventService.markAttendance(id, participant.id);

      setParticipants(prev =>
        prev.map(p => (p.id === updated.id ? updated : p))
      );
    } catch (err) {
      console.error('Update attendance failed:', err);

      // rollback
      setParticipants(prev =>
        prev.map(p => (p.id === original.id ? original : p))
      );
    }
  };

  const loading = loadingParticipants || loadingUsers;

  // ================= RENDER =================
  return (
    <div className='bg-white p-4'>
      {/* Header */}
      <div className='mb-4'>
        <BackButton />
        <h1 className='text-xl font-bold'>Attendance Check</h1>
      </div>

      {/* Student notice */}
      {isStudent && (
        <div className='mb-4 rounded-lg bg-yellow-50 p-3 text-sm text-yellow-700'>
          Attendance is managed by the event administrator.
        </div>
      )}

      {/* Not yet */}
      {!isAttendanceOpen && (
        <div className='mb-4 rounded-lg bg-gray-100 p-3 text-center text-gray-600'>
          Attendance has not started yet.
        </div>
      )}

      {/* Search */}
      <div className='relative mb-6'>
        <IoSearchOutline className='absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-gray-400' />
        <input
          type='text'
          placeholder='Search by name or student code...'
          value={searchKeyword}
          onChange={e => setSearchKeyword(e.target.value)}
          className='w-full rounded-full border py-3 pr-4 pl-12 focus:ring-2 focus:ring-blue-500'
        />
      </div>

      {/* Pagination Top */}
      {totalPages > 1 && (
        <PaginationComponent
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}

      {/* List */}
      {loading ? (
        <div className='py-10 text-center text-gray-500'>
          Loading participants...
        </div>
      ) : sortedParticipants.length === 0 ? (
        <div className='py-10 text-center text-gray-500'>
          No participants found.
        </div>
      ) : (
        <div className='space-y-3'>
          {sortedParticipants.map(p => {
            const isPresent = Boolean(p.attendedAt);
            const isMe = p.user?.id === currentUser?.id;

            return (
              <div
                key={p.id}
                onClick={() => handleToggleAttendance(p)}
                className={`flex items-center justify-between rounded-lg p-3 ${
                  isAdmin && isAttendanceOpen
                    ? 'cursor-pointer hover:bg-gray-50'
                    : 'cursor-default'
                } ${isMe ? 'bg-blue-50' : ''} `}
              >
                {/* Left */}
                <div className='flex items-center gap-3'>
                  <Avatar src={p.user?.avatarUrl} onClick={() => {}} />
                  <div>
                    <p className='font-semibold'>
                      {p.user?.name}
                      {isMe && (
                        <span className='ml-2 text-xs text-blue-600'>
                          (You)
                        </span>
                      )}
                    </p>
                    <span className='text-xs text-gray-500'>
                      {p.user?.code}
                    </span>
                  </div>
                </div>

                {/* Right */}
                <div className='flex items-center gap-4'>
                  <span
                    className={`text-sm font-semibold ${
                      !isAttendanceOpen
                        ? 'text-gray-400'
                        : isPresent
                          ? 'text-green-600'
                          : 'text-red-600'
                    }`}
                  >
                    {!isAttendanceOpen
                      ? 'Not yet'
                      : isPresent
                        ? 'Present'
                        : 'Absent'}
                  </span>

                  {isAdmin && isAttendanceOpen && (
                    <div
                      className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                        isPresent
                          ? 'border-blue-600 bg-blue-600'
                          : 'border-gray-400 bg-white'
                      }`}
                    >
                      {isPresent && (
                        <div className='h-2 w-2 rounded-full bg-white' />
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination Bottom */}
      {totalPages > 1 && (
        <PaginationComponent
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}
    </div>
  );
}
