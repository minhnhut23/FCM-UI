import { PlusIcon } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { IoChevronForward, IoDocumentTextOutline } from 'react-icons/io5';
import { useNavigate, useParams } from 'react-router';
import BackButton from '../../../components/common/Frame/AttachedItem/BackButton';
import PaginationComponent from '../../../components/common/Frame/AttachedItem/PaginationComponent';
import { formService } from '../../../services/formService';

export default function ListApplication() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [search, setSearch] = useState('');

  const fetchForms = useCallback(async () => {
    setLoading(true);
    try {
      console.log(localStorage.getItem('token'));
      const data = await formService.getFormsByClub(id, {
        page: page,
        size: 8, // Tăng size vì giao diện list tốn ít diện tích hơn
        search: search,
        type: 'APPLICATION',
      });

      setForms(data.content || []);
      setTotalPages(data.totalPages || 0);
    } catch (err) {
      console.error('Failed to fetch forms:', err);
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => {
    fetchForms();
  }, [fetchForms]);

  return (
    <div className='mx-auto max-w-5xl p-6'>
      <BackButton />

      <div className='mb-8 flex flex-col justify-between gap-4 py-4 md:flex-row md:items-center'>
        <div>
          <h1 className='text-2xl font-black tracking-tight text-orange-600'>
            Application list
          </h1>
          <p className='font-medium text-gray-400'>
            Manage and track all submission forms
          </p>
        </div>

        <button
          onClick={() => navigate(`/club/list/application/create/${id}`)} // id lấy từ useParams của trang list
          className='flex items-center justify-center gap-2 rounded-full bg-orange-500 px-3 py-3 text-sm font-bold text-white shadow-lg shadow-orange-100 transition-all hover:bg-orange-600 active:scale-95'
        >
          <PlusIcon className='h-5 w-5' />
          Create
        </button>
      </div>

      {/* Search Bar */}
      <div className='mb-6'>
        <input
          type='text'
          placeholder='Search by title...'
          className='w-full max-w-md rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm transition-all focus:border-orange-500 focus:ring-4 focus:ring-orange-50/50 focus:outline-none'
          value={search}
          onChange={e => {
            setSearch(e.target.value);
            setPage(0);
          }}
        />
      </div>

      {/* List content */}
      <div className='min-h-[400px]'>
        {loading ? (
          <div className='flex animate-pulse items-center justify-center py-20 font-bold tracking-widest text-gray-300 uppercase'>
            Loading applications...
          </div>
        ) : forms.length === 0 ? (
          <div className='rounded-3xl border-2 border-dashed border-gray-100 py-20 text-center text-gray-400'>
            <IoDocumentTextOutline className='mx-auto mb-3 text-5xl opacity-20' />
            <p className='italic'>No applications found.</p>
          </div>
        ) : (
          <div className='flex flex-col gap-3'>
            {forms.map(item => (
              <div
                key={item.id}
                onClick={() => navigate(`/application/detail/${item.id}`)}
                className='group flex cursor-pointer items-center justify-between rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:border-orange-200 hover:shadow-md'
              >
                <div className='flex items-center gap-4'>
                  <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-500 transition-colors group-hover:bg-orange-500 group-hover:text-white'>
                    <IoDocumentTextOutline className='text-xl' />
                  </div>
                  <div>
                    <h3 className='text-lg font-bold text-gray-700 transition-colors group-hover:text-orange-600'>
                      {item.title}
                    </h3>
                    <div className='mt-0.5 flex items-center gap-2'>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[10px] font-black uppercase ${
                          item.status === 'OPEN'
                            ? 'bg-green-100 text-green-600'
                            : 'bg-gray-100 text-gray-400'
                        }`}
                      >
                        {item.status}
                      </span>
                      <span className='text-xs text-gray-300'>|</span>
                      <span className='text-xs font-medium text-gray-400'>
                        ID: {item.id.toString().slice(0, 8).toUpperCase()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className='flex items-center text-gray-300 transition-transform group-hover:translate-x-1 group-hover:text-orange-500'>
                  <IoChevronForward className='text-2xl' />
                </div>
              </div>
            ))}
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
