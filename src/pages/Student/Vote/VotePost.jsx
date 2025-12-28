import { useEffect, useMemo, useState } from 'react';
import { BsPersonFill } from 'react-icons/bs';
import { FaCheckCircle } from 'react-icons/fa';
import { useParams } from 'react-router';
import { voteService } from '../../../services/voteService';

export default function VotePost({ voteId }) {
  const { id: clubId } = useParams();
  const [voteState, setVoteState] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAllOptions, setShowAllOptions] = useState(false);

  // 1. Fetch Vote Detail
  useEffect(() => {
    const getVoteDetail = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await voteService.fetchVoteById(clubId, voteId);
        setVoteState(data);
      } catch (err) {
        console.error('Error fetching vote details:', err);
        setError('Failed to load poll details.');
      } finally {
        setIsLoading(false);
      }
    };

    if (clubId && voteId) {
      getVoteDetail();
    }
  }, [clubId, voteId]);

  // 2. Calculate total voters based on the sum of all options
  const totalVoters = useMemo(() => {
    if (!voteState?.results) return 0;
    return voteState.results.reduce((acc, curr) => acc + curr.sum, 0);
  }, [voteState]);

  // 3. Option Visibility Logic
  const visibleOptions = useMemo(() => {
    if (!voteState?.results) return [];
    return showAllOptions ? voteState.results : voteState.results.slice(0, 3);
  }, [voteState, showAllOptions]);

  const remainingOptionsCount = voteState?.results
    ? voteState.results.length - visibleOptions.length
    : 0;

  // 4. Handle Voting Action
  const handleVote = async optionId => {
    // Prevent voting if the poll is inactive
    if (!voteState.active) return;

    try {
      // Optimistic Update: UI responds immediately
      setVoteState(prev => {
        const alreadyVotedOption = prev.results.find(opt => opt.selected);

        const newResults = prev.results.map(opt => {
          // If this is the newly selected option
          if (opt.id === optionId) {
            if (opt.selected) return opt; // No change if clicking same option
            return { ...opt, selected: true, sum: opt.sum + 1 };
          }
          // If this was the previously selected option, decrement it
          if (alreadyVotedOption && opt.id === alreadyVotedOption.id) {
            return { ...opt, selected: false, sum: Math.max(0, opt.sum - 1) };
          }
          return opt;
        });

        return { ...prev, results: newResults };
      });

      // TODO: Call your vote submission API here
      // await voteService.submitVote(clubId, voteId, optionId);
    } catch (err) {
      console.error('Failed to submit vote:', err);
      // Optional: Revert UI state on error
    }
  };

  if (isLoading)
    return (
      <div className='p-5 text-center text-gray-500 italic'>
        Loading poll details...
      </div>
    );
  if (error)
    return (
      <div className='p-5 text-center font-medium text-red-500'>{error}</div>
    );
  if (!voteState) return null;

  return (
    <div className='rounded-lg border border-gray-200 bg-white p-6 shadow-sm'>
      {/* Title & Status */}
      <h3 className='mb-1 text-xl font-bold text-gray-900'>{voteState.name}</h3>

      <p
        className={`mb-3 text-sm font-medium ${!voteState.active ? 'text-red-500' : 'text-gray-500'}`}
      >
        {!voteState.active ? 'Voting has ended' : 'Pick one option'}
      </p>

      {/* Participants count */}
      <div className='mb-4 flex w-fit items-center rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-600'>
        <BsPersonFill className='mr-1.5' />
        {totalVoters} {totalVoters <= 1 ? 'voter' : 'voters'}
      </div>

      {/* Options List */}
      <div className='space-y-2.5'>
        {visibleOptions.map(option => (
          <div
            key={option.id}
            onClick={() => voteState.active && handleVote(option.id)}
            className={`flex cursor-pointer items-center justify-between rounded-xl border p-3.5 transition-all duration-200 ${
              option.selected
                ? 'border-blue-500 bg-blue-50/50 shadow-sm'
                : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
            } ${!voteState.active ? 'cursor-default opacity-80 grayscale-[0.2]' : ''}`}
          >
            <span
              className={`font-semibold ${option.selected ? 'text-blue-700' : 'text-gray-700'}`}
            >
              {option.name}
            </span>

            <div className='flex items-center'>
              {option.selected && (
                <FaCheckCircle className='text-lg text-blue-600' />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* View More/Less Options */}
      {remainingOptionsCount > 0 && !showAllOptions && (
        <p className='mt-3 text-center text-xs font-medium text-gray-400 italic'>
          + {remainingOptionsCount} more{' '}
          {remainingOptionsCount === 1 ? 'option' : 'options'}
        </p>
      )}

      {voteState.results.length > 3 && (
        <button
          onClick={() => setShowAllOptions(!showAllOptions)}
          className='mt-5 w-full rounded-xl border-2 border-blue-600 bg-white py-2.5 text-sm font-bold text-blue-600 transition hover:bg-blue-600 hover:text-white'
        >
          {showAllOptions ? 'Show Less' : 'View All Options'}
        </button>
      )}
    </div>
  );
}
