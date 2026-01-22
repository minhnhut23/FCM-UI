import { useCallback, useEffect, useMemo, useState } from 'react';
import { IoSearchOutline } from 'react-icons/io5';
import { useNavigate, useParams } from 'react-router';

import BackButton from '../../../../components/common/Frame/AttachedItem/BackButton';
import PaginationComponent from '../../../../components/common/Frame/AttachedItem/PaginationComponent';
import Avatar from '../../../../components/common/Frame/Avatar';

import { useAuth } from '../../../../hooks/useAuth';
import { useClubPermission } from '../../../../hooks/useClubPermission'; // Hook phân quyền CLB
import { useUsersByIds } from '../../../../hooks/useUsersByIds';
import { eventService } from '../../../../services/eventService';
import { userService } from '../../../../services/userService';

const ITEMS_PER_PAGE = 20;

export default function CheckAttend() {
  const { id } = useParams();
  const [participants, setParticipants] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [loadingParticipants, setLoadingParticipants] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [eventDetail, setEventDetail] = useState(null);
  const navigate = useNavigate();

  const { isAdmin, isStudent } = useAuth();

  // Lấy thông tin Event để có clubId check quyền Manager
  useEffect(() => {
    if (id) {
      eventService.getEventDetail(id).then(setEventDetail);
    }
  }, [id]);
  const mainClubId = useMemo(() => {
    if (!eventDetail?.organizers) return null;
    const mainOrganizer = eventDetail.organizers.find(
      org => org.organizerType === 'MAIN'
    );
    return mainOrganizer ? mainOrganizer.clubId : null;
  }, [eventDetail]);

  // 3. Truyền mainClubId vào Hook để check quyền
  const {
    isPresident,
    isManager,
    loading: loadingPerm,
  } = useClubPermission(mainClubId);
  // Logic: Admin hệ thống HOẶC Manager/President của CLB đều có quyền duyệt
  const canCheckAttendance = useMemo(() => {
    if (isAdmin) return true;
    return isPresident || isManager;
  }, [isAdmin, isPresident, isManager]);

  const attendanceStartTime = '2026-01-15T16:00:00Z';
  const isAttendanceOpen = new Date() >= new Date(attendanceStartTime);

  useEffect(() => {
    userService.getCurrentUser().then(setCurrentUser);
  }, []);

  const fetchParticipants = useCallback(async () => {
    try {
      setLoadingParticipants(true);
      const [resJoined, resAttended] = await Promise.all([
        eventService.getParticipants(id, {
          page: page - 1,
          size: ITEMS_PER_PAGE,
          status: 'JOINED',
        }),
        eventService.getParticipants(id, {
          page: page - 1,
          size: ITEMS_PER_PAGE,
          status: 'ATTENDED',
        }),
      ]);

      const joinedList = resJoined?.content ?? [];
      const attendedList = resAttended?.content ?? [];
      setParticipants([...joinedList, ...attendedList]);
      setTotalPages(
        Math.max(resJoined?.totalPages ?? 0, resAttended?.totalPages ?? 0)
      );
    } catch (err) {
      console.error('Fetch participants failed:', err);
    } finally {
      setLoadingParticipants(false);
    }
  }, [id, page]);

  useEffect(() => {
    if (id) fetchParticipants();
  }, [fetchParticipants, id]);

  const userIds = useMemo(
    () => participants.map(p => p.userId),
    [participants]
  );
  const { usersMap, loading: loadingUsers } = useUsersByIds(userIds);

  const mergedParticipants = useMemo(() => {
    return participants.map(p => ({
      ...p,
      user: usersMap[p.userId],
    }));
  }, [participants, usersMap]);

  const filteredParticipants = useMemo(() => {
    if (!searchKeyword) return mergedParticipants;
    const keyword = searchKeyword.toLowerCase();
    return mergedParticipants.filter(
      p =>
        p.user?.name?.toLowerCase().includes(keyword) ||
        p.user?.code?.toLowerCase().includes(keyword)
    );
  }, [mergedParticipants, searchKeyword]);

  const sortedParticipants = useMemo(() => {
    if (!currentUser) return filteredParticipants;
    return [...filteredParticipants].sort((a, b) => {
      if (a.userId === currentUser.id) return -1;
      if (b.userId === currentUser.id) return 1;
      return 0;
    });
  }, [filteredParticipants, currentUser]);

  const handleToggleAttendance = async participant => {
    // Sử dụng canCheckAttendance thay vì isAdmin
    if (!canCheckAttendance || !isAttendanceOpen) return;

    const isCurrentlyAttended = participant.status === 'ATTENDED';

    setParticipants(prev =>
      prev.map(p =>
        p.id === participant.id
          ? {
              ...p,
              status: isCurrentlyAttended ? 'JOINED' : 'ATTENDED',
              attendedAt: isCurrentlyAttended ? null : new Date().toISOString(),
            }
          : p
      )
    );

    try {
      await eventService.markAttendance(id, participant.id);
    } catch (err) {
      console.error('Update attendance failed:', err);
      fetchParticipants();
    }
  };

  const loading = loadingParticipants || loadingUsers || loadingPerm;

  return (
    <div className='bg-white p-4'>
      <div className='mb-4'>
        <BackButton />
        <h1 className='text-xl font-bold'>Attendance Check</h1>
      </div>

      {/* Hiển thị thông báo nếu là sinh viên thường (không có quyền Manager) */}
      {isStudent && !canCheckAttendance && (
        <div className='mb-4 rounded-lg bg-yellow-50 p-3 text-sm text-yellow-700'>
          Attendance is managed by the event administrator or club managers.
        </div>
      )}

      {!isAttendanceOpen && (
        <div className='mb-4 rounded-lg bg-gray-100 p-3 text-center text-gray-600'>
          Attendance has not started yet.
        </div>
      )}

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

      {totalPages > 1 && (
        <PaginationComponent
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}

      {loading && participants.length === 0 ? (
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
            const isPresent = p.status === 'ATTENDED';
            const isMe = p.userId === currentUser?.id;

            return (
              <div
                key={p.id}
                onClick={() => handleToggleAttendance(p)}
                className={`flex items-center justify-between rounded-lg p-3 ${
                  canCheckAttendance && isAttendanceOpen
                    ? 'cursor-pointer hover:bg-gray-50'
                    : 'cursor-default'
                } ${isMe ? 'bg-blue-50' : ''} `}
              >
                <div className='flex items-center gap-3'>
                  <Avatar
                    src={p.user?.avatarURL}
                    onClick={() => navigate(`/profile/${p.user?.id}`)}
                  />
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

                  {/* UI Checkbox chỉ cho phép tương tác nếu canCheckAttendance = true */}
                  {canCheckAttendance && isAttendanceOpen && (
                    <div
                      className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                        isPresent
                          ? 'border-blue-600 bg-blue-600'
                          : 'border-gray-400 bg-white'
                      }`}
                    >
                      {isPresent && (
                        <div className='h-2.5 w-2.5 rounded-full bg-white' />
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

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
