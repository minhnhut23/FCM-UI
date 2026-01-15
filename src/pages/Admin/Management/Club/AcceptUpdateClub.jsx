import { useEffect, useState } from 'react';
import { FaSignature } from 'react-icons/fa';
import { useParams } from 'react-router-dom';
import ReasonPopup from '../../../../components/club/ReasonPopup';
import BackButton from '../../../../components/common/Frame/AttachedItem/BackButton';
import { clubService } from '../../../../services/clubService';

const CompareSection = ({ title, current, updated, isImage = false }) => {
  const hasChanged = current !== updated;

  return (
    <div
      className={`rounded-2xl border ${
        hasChanged
          ? 'border-blue-100 bg-blue-50/30'
          : 'border-gray-100 bg-white'
      } mb-6 p-6 shadow-sm`}
    >
      <div className='mb-4 flex items-center justify-between border-b border-gray-50 pb-2'>
        <h3 className='text-md font-semibold text-gray-800'>{title}</h3>
        {hasChanged && (
          <span className='rounded-full bg-blue-100 px-3 py-1 text-[10px] font-bold tracking-tight text-blue-600 uppercase'>
            Modified
          </span>
        )}
      </div>

      <div className='grid grid-cols-1 gap-10 md:grid-cols-2'>
        {/* Cột dữ liệu cũ - Giữ nguyên màu sắc, không làm xám */}
        <div>
          <p className='mb-3 text-[10px] font-bold tracking-wider text-gray-400 uppercase'>
            Current Version
          </p>
          {isImage ? (
            <div className='relative h-48 w-48 overflow-hidden rounded-xl border border-gray-200 bg-gray-50'>
              <img
                src={current || 'https://placehold.co/300'}
                alt='Current'
                className='h-full w-full object-cover'
              />
            </div>
          ) : (
            <p className='text-sm leading-relaxed whitespace-pre-wrap text-gray-600'>
              {current || '(Empty)'}
            </p>
          )}
        </div>

        {/* Cột dữ liệu mới */}
        <div>
          <p className='mb-3 text-[10px] font-bold tracking-wider text-blue-500 uppercase'>
            New Proposal
          </p>
          {isImage ? (
            <div className='relative h-48 w-48 overflow-hidden rounded-xl border-2 border-blue-400 bg-gray-50 shadow-md'>
              <img
                src={updated || 'https://placehold.co/300'}
                alt='New'
                className='h-full w-full object-cover'
              />
              <div className='absolute top-2 right-2 rounded bg-blue-500 px-1.5 py-0.5 text-[8px] font-bold text-white uppercase'>
                New
              </div>
            </div>
          ) : (
            <p
              className={`text-sm leading-relaxed font-medium whitespace-pre-wrap ${
                hasChanged ? 'text-blue-700' : 'text-gray-700'
              }`}
            >
              {updated}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default function AcceptUpdateClub() {
  const { id } = useParams();
  const [requestData, setRequestData] = useState(null);
  const [status, setStatus] = useState('PENDING');
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showRejectPopup, setShowRejectPopup] = useState(false);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);
        const response = await clubService.fetchUpdateClubRequestDetail(id);
        const data = Array.isArray(response)
          ? response.find(item => item.requestId === id)
          : response;
        setRequestData(data);
        setStatus(data?.status?.toUpperCase() || 'PENDING');
      } catch (err) {
        console.error('Failed to fetch update details', err);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchDetail();
  }, [id]);

  const handleApprove = async () => {
    if (!window.confirm('Confirm APPROVE these changes?')) return;
    setIsSubmitting(true);
    try {
      await clubService.approveUpdateClub(id);
      setStatus('APPROVED');
    } catch (err) {
      alert('Approval failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRejectConfirm = async reason => {
    setIsSubmitting(true);
    try {
      await clubService.rejectUpdateClub(id, reason);
      setStatus('REJECTED');
      setShowRejectPopup(false);
    } catch (err) {
      alert('Rejection failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading)
    return (
      <div className='p-20 text-center text-sm text-gray-400 italic'>
        Loading update request...
      </div>
    );
  if (!requestData)
    return (
      <div className='p-20 text-center text-sm text-gray-500'>
        No update request data found.
      </div>
    );

  return (
    <div className='mx-auto min-h-screen max-w-5xl bg-gray-50/20 p-4'>
      <BackButton />

      <div className='space-y-6'>
        {/* Header Header gọn gàng */}
        <div className='flex flex-col items-center justify-between rounded-2xl bg-white p-6 md:flex-row'>
          <h1 className='text-xl font-bold'>Review Club Update</h1>

          <div className='mt-6 flex gap-3 md:mt-0'>
            {status === 'PENDING' ? (
              <>
                <button
                  onClick={() => setShowRejectPopup(true)}
                  disabled={isSubmitting}
                  className='rounded-xl border border-red-100 px-6 py-2.5 text-sm font-semibold text-red-500 transition-colors hover:bg-red-50'
                >
                  Reject
                </button>
                <button
                  onClick={handleApprove}
                  disabled={isSubmitting}
                  className='rounded-xl bg-blue-600 px-8 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-100 transition-all hover:bg-blue-700'
                >
                  Approve
                </button>
              </>
            ) : (
              <div
                className={`rounded-xl border px-8 py-2.5 text-sm font-bold ${
                  status === 'APPROVED'
                    ? 'border-green-100 bg-green-50 text-green-600'
                    : 'border-red-100 bg-red-50 text-red-600'
                }`}
              >
                {status === 'APPROVED'
                  ? '✓ CHANGES APPLIED'
                  : '✕ UPDATE REJECTED'}
              </div>
            )}
          </div>
        </div>

        {/* Nội dung so sánh */}
        <CompareSection
          title='Club Name'
          current={requestData.currentName}
          updated={requestData.newName}
        />

        <CompareSection
          title='Club Avatar'
          current={requestData.currentAvatarUrl}
          updated={requestData.newAvatarUrl}
          isImage={true}
        />

        <CompareSection
          title='Club Introduction'
          current={requestData.currentIntroduction}
          updated={requestData.newIntroduction}
        />

        <CompareSection
          title='Regulations & Rules'
          current={requestData.currentRule}
          updated={requestData.newRule}
        />

        {/* Verification Section */}
        <div className='rounded-2xl border border-gray-100 bg-white p-6 shadow-sm'>
          <h3 className='text-md mb-6 border-b border-gray-50 pb-2 font-semibold text-gray-800'>
            Verification Signature
          </h3>
          <div className='flex flex-col items-center justify-center'>
            <div className='relative flex h-40 w-full max-w-lg items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-gray-50/50'>
              {requestData.signatureUrl ? (
                <img
                  src={requestData.signatureUrl}
                  alt='Signature'
                  className='max-h-full max-w-full object-contain p-4 mix-blend-multiply'
                />
              ) : (
                <div className='flex flex-col items-center text-gray-300'>
                  <FaSignature size={40} />
                  <span className='mt-2 text-xs font-medium'>
                    No signature provided
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <ReasonPopup
        show={showRejectPopup}
        onClose={() => setShowRejectPopup(false)}
        onConfirm={handleRejectConfirm}
        isSubmitting={isSubmitting}
        title='Reject Update Request'
        description={`Please provide a reason why you are rejecting the update for "${requestData.newName}".`}
      />
    </div>
  );
}
