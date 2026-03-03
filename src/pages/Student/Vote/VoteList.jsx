import { useEffect, useMemo, useState } from 'react';
import { FaCheck, FaChevronDown, FaExternalLinkAlt } from 'react-icons/fa';
import { useParams } from 'react-router';
import Modal from '../../../components/vote/Modal';
import { voteService } from '../../../services/voteService';
import VotePost from './VotePost';

// Filter options in English
const FILTERS = [
  { key: 'all', label: 'All', isActive: null },
  { key: 'active', label: 'Active', isActive: true },
  { key: 'ended', label: 'Ended', isActive: false },
];

export default function VoteList() {
  const { id: clubId } = useParams();
  const [votes, setVotes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedVoteId, setSelectedVoteId] = useState(null);
  const [currentFilter, setCurrentFilter] = useState('all');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // 1. Fetch data from your API structure
  useEffect(() => {
    const fetchVotes = async () => {
      setIsLoading(true);
      setError(null);
      try {
        // Fetching page 0 with a large size to get the list
        const data = await voteService.fetchAllVotesByClub(clubId, 0, 20);

        // Use the 'content' array from your Pageable response
        setVotes(data.content || []);
      } catch (err) {
        console.error('Error loading votes:', err);
        setError('Could not load the voting list. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };

    if (clubId) fetchVotes();
  }, [clubId]);

  // 2. Filter logic
  const filteredVotes = useMemo(() => {
    const filterSetting = FILTERS.find(f => f.key === currentFilter);
    if (filterSetting.isActive === null) return votes;
    return votes.filter(v => v.isActive === filterSetting.isActive);
  }, [votes, currentFilter]);

  const currentLabel =
    FILTERS.find(f => f.key === currentFilter)?.label || 'All';

  if (isLoading)
    return (
      <div className='p-10 text-center text-gray-500'>Loading polls...</div>
    );
  if (error)
    return (
      <div className='p-10 text-center font-medium text-red-500'>{error}</div>
    );

  return (
    <div className='p-1'>
      {/* FILTER DROPDOWN BLOCK */}
      <div className='relative mb-6 w-48'>
        {/* Main Button */}
        <button
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className='flex w-full items-center justify-between rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-700 shadow-sm transition-colors hover:bg-gray-50'
        >
          <span className='font-medium'>{currentLabel}</span>
          <FaChevronDown
            className={`ml-2 h-4 w-4 transform transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : 'rotate-0'}`}
          />
        </button>

        {/* Dropdown Menu */}
        {isDropdownOpen && (
          <div className='ring-opacity-5 absolute left-0 z-10 mt-2 w-full origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black focus:outline-none'>
            <div className='py-1'>
              {FILTERS.map(filter => (
                <button
                  key={filter.key}
                  onClick={() => {
                    setCurrentFilter(filter.key);
                    setIsDropdownOpen(false);
                  }}
                  className={`block w-full px-4 py-2 text-left text-sm transition-colors ${
                    currentFilter === filter.key
                      ? 'bg-blue-50 font-semibold text-blue-600'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* VOTING LIST GRID */}
      <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
        {filteredVotes.length > 0 ? (
          filteredVotes.map(vote => (
            <div
              key={vote.id}
              onClick={() => setSelectedVoteId(vote.id)}
              className='flex cursor-pointer items-center justify-between rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md'
            >
              <div className='min-w-0 flex-1 pr-4'>
                <p
                  className='truncate text-lg font-bold text-gray-900'
                  title={vote.name}
                >
                  {vote.name}
                </p>
                <div className='mt-2 flex items-center gap-3'>
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                      !vote.isActive
                        ? 'border border-red-100 bg-red-50 text-red-600'
                        : 'border border-green-100 bg-green-50 text-green-600'
                    }`}
                  >
                    {!vote.isActive ? (
                      <FaCheck className='mr-1.5' />
                    ) : (
                      <FaExternalLinkAlt className='mr-1.5' size={10} />
                    )}
                    {vote.isActive ? 'Active' : 'Ended'}
                  </span>

                  {/* Participant count placeholder if available in your final API */}
                  {vote.totalVoters !== undefined && (
                    <span className='text-xs font-medium text-gray-400'>
                      {vote.totalVoters} participants
                    </span>
                  )}
                </div>
              </div>
              <div className='flex-shrink-0'>
                <div className='flex h-8 w-8 items-center justify-center rounded-full bg-gray-50 text-gray-300 group-hover:bg-blue-50 group-hover:text-blue-500'>
                  <FaChevronDown className='-rotate-90' />
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className='col-span-2 rounded-2xl border-2 border-dashed border-gray-100 bg-gray-50/50 py-16 text-center'>
            <p className='font-medium text-gray-500'>
              No polls found for this category.
            </p>
          </div>
        )}
      </div>

      {/* Voting Detail Modal */}
      <Modal isOpen={!!selectedVoteId} onClose={() => setSelectedVoteId(null)}>
        {selectedVoteId && <VotePost voteId={selectedVoteId} />}
      </Modal>
    </div>
  );
}
