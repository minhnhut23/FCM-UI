import { useCallback, useEffect, useState } from 'react';
import { IoChevronForward, IoDocumentTextOutline } from 'react-icons/io5';
import { useNavigate } from 'react-router';

import BackButton from '../../../components/common/Frame/AttachedItem/BackButton';
import PaginationComponent from '../../../components/common/Frame/AttachedItem/PaginationComponent';

import { clubService } from '../../../services/clubService';
import { formService } from '../../../services/formService';

export default function ListApplication() {
  const navigate = useNavigate();

  const [forms, setForms] = useState([]);
  const [clubMap, setClubMap] = useState({});
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [search, setSearch] = useState('');

  // ================= FETCH DATA =================
  const fetchForms = useCallback(async () => {
    setLoading(true);
    try {
      const data = await formService.getAllForms({
        page,
        size: 8,
        search,
        type: 'CLUB_REPORT',
      });

      const formList = data.content || [];
      setForms(formList);
      setTotalPages(data.totalPages || 0);

      // ===== LẤY UNIQUE CLUB IDS =====
      const clubIds = [...new Set(formList.map(f => f.clubId).filter(Boolean))];

      // ===== FETCH CLUB DETAILS SONG SONG =====
      const clubResponses = await Promise.all(
        clubIds.map(id => clubService.fetchClubDetails(id))
      );

      // ===== MAP clubId -> club =====
      const map = {};
      clubResponses.forEach(club => {
        map[club.id] = club;
      });

      setClubMap(map);
    } catch (error) {
      console.error('Failed to fetch forms:', error);
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => {
    fetchForms();
  }, [fetchForms]);

  // ================= UI =================
  return (
    <div className='mx-auto max-w-5xl p-6'>
      <BackButton />

      {/* Header */}
      <div className='mb-8 flex flex-col gap-4'>
        <h1 className='text-2xl font-black tracking-tight text-orange-600'>
          Application list
        </h1>
        <p className='font-medium text-gray-400'>
          Manage and track all submission forms
        </p>
      </div>

      {/* Search */}
      <div className='mb-6'>
        <input
          type='text'
          placeholder='Search by title...'
          className='w-full max-w-md rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm focus:border-orange-500 focus:ring-4 focus:ring-orange-50'
          value={search}
          onChange={e => {
            setSearch(e.target.value);
            setPage(0);
          }}
        />
      </div>

      {/* Content */}
      <div className='min-h-[400px]'>
        {loading ? (
          <div className='flex justify-center py-20 font-bold text-gray-300 uppercase'>
            Loading applications...
          </div>
        ) : forms.length === 0 ? (
          <div className='rounded-3xl border-2 border-dashed border-gray-100 py-20 text-center text-gray-400'>
            <IoDocumentTextOutline className='mx-auto mb-3 text-5xl opacity-20' />
            <p>No applications found</p>
          </div>
        ) : (
          <div className='flex flex-col gap-3'>
            {forms.map(item => {
              const club = clubMap[item.clubId];

              return (
                <div
                  key={item.id}
                  onClick={() =>
                    navigate(
                      `/management/application/detail/${item.id}/${item.createdBy}`
                    )
                  }
                  className='group flex cursor-pointer items-center justify-between rounded-2xl border border-gray-100 bg-white p-5 shadow-sm hover:border-orange-200 hover:shadow-md'
                >
                  <div className='flex items-center gap-4'>
                    {/* Club Avatar */}
                    {club?.avatarUrl ? (
                      <img
                        src={club.avatarUrl}
                        alt={club.name}
                        className='h-11 w-11 rounded-xl border object-cover'
                      />
                    ) : (
                      <div className='flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-500'>
                        <IoDocumentTextOutline />
                      </div>
                    )}

                    {/* Info */}
                    <div>
                      <h3 className='text-lg font-bold text-gray-700 group-hover:text-orange-600'>
                        {item.title}
                      </h3>

                      <p className='text-sm font-medium text-gray-400'>
                        {club?.name || 'Unknown club'}
                      </p>

                      <div className='mt-1 flex items-center gap-2'>
                        <span
                          className={`rounded-md px-2 py-0.5 text-[10px] font-black uppercase ${
                            item.status === 'APPROVED'
                              ? 'bg-green-100 text-green-600'
                              : item.status === 'REJECTED'
                                ? 'bg-red-100 text-red-600'
                                : 'bg-yellow-100 text-yellow-600'
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <IoChevronForward className='text-2xl text-gray-300 transition group-hover:translate-x-1 group-hover:text-orange-500' />
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className='mt-10 border-t border-gray-50 pt-6'>
          <PaginationComponent
            page={page + 1}
            totalPages={totalPages}
            onPageChange={p => setPage(p - 1)}
          />
        </div>
      )}
    </div>
  );
}
