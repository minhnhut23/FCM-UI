import { PlusIcon } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { IoChevronForward, IoDocumentTextOutline } from 'react-icons/io5';
import { useNavigate, useParams } from 'react-router';

import BackButton from '../../../components/common/Frame/AttachedItem/BackButton';
import PaginationComponent from '../../../components/common/Frame/AttachedItem/PaginationComponent';
import { formService } from '../../../services/formService';

export default function ListApplication() {
  const navigate = useNavigate();
  const { clubId } = useParams(); // ✅ FIX

  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [search, setSearch] = useState('');

  const fetchForms = useCallback(async () => {
    if (!clubId) return;

    setLoading(true);
    try {
      const data = await formService.getFormsByClub(clubId, {
        page,
        size: 8,
        search,
        type: 'CLUB_REPORT',
      });

      setForms(data.content || []);
      setTotalPages(data.totalPages || 0);
    } catch (err) {
      console.error('Failed to fetch forms:', err);
    } finally {
      setLoading(false);
    }
  }, [clubId, page, search]);

  useEffect(() => {
    fetchForms();
  }, [fetchForms]);

  const renderStatus = status => {
    switch (status) {
      case 'APPROVED':
        return 'bg-green-100 text-green-600';
      case 'REJECTED':
        return 'bg-red-100 text-red-600';
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-600';
      default:
        return 'bg-gray-100 text-gray-400';
    }
  };

  return (
    <div className='mx-auto max-w-5xl p-6'>
      <BackButton />

      {/* Header */}
      <div className='mb-8 flex flex-col justify-between gap-4 py-4 md:flex-row md:items-center'>
        <div>
          <h1 className='text-2xl font-black tracking-tight text-orange-600'>
            Application list
          </h1>
          <p className='font-medium text-gray-400'>
            Manage and track all submission forms
          </p>
        </div>

        {/* ✅ CREATE BUTTON */}
        <button
          onClick={() => navigate(`/club/list/application/create/${clubId}`)}
          className='flex items-center gap-2 rounded-full bg-orange-500 px-4 py-3 text-sm font-bold text-white shadow hover:bg-orange-600'
        >
          <PlusIcon className='h-5 w-5' />
          Create
        </button>
      </div>

      {/* Search */}
      <div className='mb-6'>
        <input
          type='text'
          placeholder='Search by title...'
          className='w-full max-w-md rounded-xl border px-5 py-3 text-sm'
          value={search}
          onChange={e => {
            setSearch(e.target.value);
            setPage(0);
          }}
        />
      </div>

      {/* List */}
      <div className='min-h-[400px]'>
        {loading ? (
          <div className='flex justify-center py-20 text-gray-300'>
            Loading applications...
          </div>
        ) : forms.length === 0 ? (
          <div className='rounded-3xl border-2 border-dashed py-20 text-center text-gray-400'>
            <IoDocumentTextOutline className='mx-auto mb-3 text-5xl opacity-20' />
            No applications found
          </div>
        ) : (
          <div className='flex flex-col gap-3'>
            {forms.map(item => (
              <div
                key={item.id}
                onClick={() => navigate(`/application/detail/${item.id}`)}
                className='group flex cursor-pointer items-center justify-between rounded-2xl border bg-white p-5 shadow-sm hover:shadow-md'
              >
                <div className='flex items-center gap-4'>
                  <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-500'>
                    <IoDocumentTextOutline />
                  </div>

                  <div>
                    <h3 className='text-lg font-bold text-gray-700 group-hover:text-orange-600'>
                      {item.title}
                    </h3>

                    <span
                      className={`mt-1 inline-block rounded-md px-2 py-0.5 text-[10px] font-black uppercase ${renderStatus(
                        item.status
                      )}`}
                    >
                      {item.status}
                    </span>
                  </div>
                </div>

                <IoChevronForward className='text-2xl text-gray-300 group-hover:translate-x-1 group-hover:text-orange-500' />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className='mt-10 border-t pt-6'>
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
