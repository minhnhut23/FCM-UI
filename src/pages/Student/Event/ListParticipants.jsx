import { useEffect, useMemo, useState } from 'react';
import { IoSearchOutline } from 'react-icons/io5';

import PaginationComponent from '../../../components/common/Frame/AttachedItem/PaginationComponent';
import StudentManageTable from '../../../components/management/Member/StudentManageTable';

import { useParams } from 'react-router';
import BackButton from '../../../components/common/Frame/AttachedItem/BackButton';
import { useUsersByIds } from '../../../hooks/useUsersByIds';
import { eventService } from '../../../services/eventService';

const ITEMS_PER_PAGE = 20;

export default function ListParticipants() {
  // ================= STATE =================
  const [participants, setParticipants] = useState([]);
  const [page, setPage] = useState(1); // UI page (1-based)
  const [totalPages, setTotalPages] = useState(0);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [loadingParticipants, setLoadingParticipants] = useState(false);
  const { id } = useParams();
  console.log('idd:', id);

  // ================= FETCH PARTICIPANTS (GỘP 2 STATUS) =================
  useEffect(() => {
    async function fetchParticipants() {
      try {
        setLoadingParticipants(true);

        // Tải song song cả 2 trạng thái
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

        const joinedList = resJoined?.content || [];
        const attendedList = resAttended?.content || [];

        setParticipants([...joinedList, ...attendedList]);
        setTotalPages(
          Math.max(resJoined?.totalPages || 0, resAttended?.totalPages || 0)
        );
      } catch (err) {
        console.error('Fetch participants failed:', err);
      } finally {
        setLoadingParticipants(false);
      }
    }

    if (id) fetchParticipants();
  }, [id, page]);

  // ================= FETCH USERS (REUSABLE) =================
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

  const loading = loadingParticipants || loadingUsers;

  // ================= RENDER (GIỮ NGUYÊN UI CỦA BẠN) =================
  return (
    <div className='p-4'>
      {/* Header */}
      <BackButton />
      <div className='mb-3 flex items-center justify-between px-2 py-3'>
        <h1 className='text-2xl font-semibold'>Event Participants</h1>
      </div>

      {/* Search */}
      <div className='relative flex items-center gap-2 px-2 pb-6'>
        <input
          type='text'
          placeholder='Search by name or student code...'
          value={searchKeyword}
          onChange={e => setSearchKeyword(e.target.value)}
          className='flex-1 rounded-full border px-4 py-2 pr-10 focus:ring-2 focus:ring-blue-500 focus:outline-none'
        />
        <IoSearchOutline className='absolute right-4 h-5 w-5 text-gray-400' />
      </div>

      {/* Pagination Top */}
      {totalPages > 1 && (
        <PaginationComponent
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}

      {/* Content */}
      {loading ? (
        <div className='py-10 text-center text-gray-500'>
          Loading participants...
        </div>
      ) : filteredParticipants.length > 0 ? (
        <div className='grid grid-cols-1 justify-items-center gap-8 px-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3'>
          {filteredParticipants.map(p => (
            <StudentManageTable
              key={p.id}
              student={{
                id: p.user?.id,
                name: p.user?.name,
                code: p.user?.code,
                avatar: p.user?.avatarURL,
                status: p.status,
              }}
            />
          ))}
        </div>
      ) : (
        <div className='py-10 text-center text-gray-500'>
          No participants found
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
