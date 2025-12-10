import { useMemo, useState } from 'react';
import PaginationComponent from '../../../components/common/Frame/PaginationComponent';
import RollbackButton from '../../../components/common/Frame/RollbackButton';
import MemberPlate from '../../../components/management/Club/MemberList/MemberPlate';

export default function ClubMember() {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const [successMessage, setSuccessMessage] = useState(''); // success toast
  const itemsPerPage = 36;

  // Source of truth: club members
  const [members, setMembers] = useState(() =>
    Array.from({ length: 120 }, (_, i) => ({
      id: i + 1,
      name: `Student ${i + 1}`,
      code: `CE${String(i + 1).padStart(6, '0')}`,
      avatar: `https://i.pravatar.cc/100?img=${(i % 70) + 1}`,
      role:
        i === 0
          ? 'president'
          : i === 1
            ? 'vice'
            : i === 2
              ? 'treasurer'
              : 'member',
    }))
  );

  // Filter + paginate
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return members;
    return members.filter(
      m => m.name.toLowerCase().includes(q) || m.code.toLowerCase().includes(q)
    );
  }, [members, query]);

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const start = (page - 1) * itemsPerPage;
  const currentMembers = filtered.slice(start, start + itemsPerPage);

  // Actions
  const handleChangePosition = (id, newRole) => {
    setMembers(prev =>
      prev.map(m => (m.id === id ? { ...m, role: newRole } : m))
    );
  };

  const handleKickOut = id => {
    const expelled = members.find(m => m.id === id);
    setMembers(prev => prev.filter(m => m.id !== id));
    setPage(p => {
      const newTotalPages = Math.ceil((filtered.length - 1) / itemsPerPage);
      return Math.min(p, Math.max(newTotalPages, 1));
    });

    // Show success toast
    if (expelled) {
      setSuccessMessage(`${expelled.name} has been expelled successfully.`);
      setTimeout(() => setSuccessMessage(''), 4000);
    }
  };

  const club = {
    id: 1,
    name: 'Science Club',
    members: members,
  };

  return (
    <div className='p-4'>
      <RollbackButton
        onClick={() => (window.location.href = '/management/event/feedback')}
        label='Back to club'
      />

      {/* Header */}
      <div className='mb-3 px-2 py-3'>
        <h1 className='text-2xl font-semibold text-gray-800'>
          {club.name} Member Management
        </h1>
        <div className='mt-2 flex items-center justify-between'>
          <h2 className='text-lg text-gray-600'>
            Total members:{' '}
            <span className='font-bold'>{club.members.length}</span>
          </h2>
          <a
            href={`/club/${club.id}/member/requests`}
            className='rounded-full bg-gray-100 px-3 py-1 text-sm active:border-gray-300 active:bg-gray-200'
          >
            Request List
          </a>
        </div>
      </div>

      {/* Search */}
      <div className='flex items-center gap-2 px-2'>
        <input
          type='text'
          placeholder='Search..'
          value={query}
          onChange={e => {
            setQuery(e.target.value);
            setPage(1);
          }}
          className='flex-1 rounded-full border px-3 py-1'
        />
      </div>

      {/* Member plates */}
      <div className='mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
        {currentMembers.map(student => (
          <MemberPlate
            key={student.id}
            student={student}
            onChangePosition={handleChangePosition}
            onKickOut={handleKickOut}
          />
        ))}
      </div>

      {/* Pagination */}
      <PaginationComponent
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />

      {/* Success toast */}
      {successMessage && (
        <div className='fixed right-4 bottom-4 z-50 rounded-md bg-green-600 px-4 py-2 text-sm text-white shadow-lg'>
          {successMessage}
        </div>
      )}
    </div>
  );
}
