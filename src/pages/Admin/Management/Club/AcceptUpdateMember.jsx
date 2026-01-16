import { Calendar, Check, FileSignature, Info, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ReasonPopup from '../../../../components/club/ReasonPopup';
import BackButton from '../../../../components/common/Frame/AttachedItem/BackButton';
import { useClubInfo } from '../../../../hooks/useClubInfo';
import { clubService } from '../../../../services/clubService';

export default function MemberUpdateDetail() {
  const { id: requestId } = useParams();
  const navigate = useNavigate();

  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // State điều khiển Popup
  const [showRejectPopup, setShowRejectPopup] = useState(false);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const data = await clubService.getRequestById(requestId);
        setRequest(data);
      } catch (err) {
        console.error('Failed to fetch detail', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [requestId]);

  const { clubInfo } = useClubInfo(request?.clubId);

  const handleApprove = async () => {
    if (!window.confirm('Approve this personnel change?')) return;
    setSubmitting(true);
    try {
      await clubService.approveRequest(requestId);
      alert('Approved successfully!');
      navigate(-1);
    } catch (err) {
      alert('Error: ' + (err.response?.data?.message || 'Failed to approve'));
    } finally {
      setSubmitting(false);
    }
  };

  // Xử lý khi xác nhận trên Popup
  const handleConfirmReject = async reason => {
    setSubmitting(true);
    try {
      await clubService.rejectRequest(requestId, reason);
      alert('Request rejected successfully.');
      setShowRejectPopup(false);
      navigate(-1);
    } catch (err) {
      alert('Error rejecting request.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading)
    return (
      <div className='flex min-h-[400px] items-center justify-center p-10 text-center'>
        <div className='h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent'></div>
      </div>
    );

  if (!request)
    return <div className='p-10 text-center'>Request data not found.</div>;

  return (
    <div className='mx-auto max-w-6xl space-y-6 p-6'>
      <BackButton />

      {/* SECTION 1: CLUB INFO HEADER */}
      <div className='rounded-2xl border border-gray-100 bg-white p-6 shadow-sm'>
        <div className='items-center justify-between'>
          <div className='flex items-center gap-5'>
            <img
              src={clubInfo?.avatarUrl || 'https://placehold.co/100'}
              className='h-20 w-20 rounded-2xl border object-cover shadow-sm'
              alt='logo'
            />
            <div>
              <h1 className='text-2xl font-black tracking-tight text-gray-900'>
                {clubInfo?.name || 'Loading Name...'}
              </h1>
              <div className='mt-1 flex items-center gap-4 text-sm text-gray-500'>
                <span className='flex items-center gap-1 font-medium'>
                  <Calendar size={14} /> Submitted on:{' '}
                  {new Date(request.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>

          <div className='flex justify-end gap-3'>
            <button
              onClick={() => setShowRejectPopup(true)}
              disabled={submitting}
              className='flex min-w-[120px] items-center justify-center gap-2 rounded-xl border border-red-100 bg-white px-4 py-2 text-sm font-bold text-red-600 transition-all hover:bg-red-50 disabled:opacity-50'
            >
              <X size={18} /> REJECT
            </button>

            <button
              onClick={handleApprove}
              disabled={submitting}
              className='flex min-w-[120px] items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-green-100 transition-all hover:bg-green-700 active:scale-95 disabled:opacity-50'
            >
              <Check size={18} /> APPROVE
            </button>
          </div>
        </div>
      </div>

      {/* SECTION 2: COMPARISON TABLE */}
      <div className='overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm'>
        <div className='flex items-center gap-2 border-b border-gray-50 bg-gray-50/30 p-6 font-bold text-gray-800'>
          <Info size={20} className='text-blue-500' /> Personnel Change Details
        </div>
        <table className='w-full text-left'>
          <thead className='bg-gray-50 text-[11px] font-black tracking-widest text-gray-400 uppercase'>
            <tr>
              <th className='px-8 py-4'>Position</th>
              <th className='px-8 py-4'>Current Member</th>
              <th className='px-8 py-4'>Proposed Successor</th>
            </tr>
          </thead>
          <tbody className='divide-y divide-gray-50'>
            {request.members.map((m, idx) => (
              <tr
                key={idx}
                className={m.newUserId ? 'bg-blue-50/20' : 'opacity-40'}
              >
                <td className='px-8 py-6'>
                  <span className='rounded-lg bg-gray-100 px-3 py-1.5 text-[10px] font-black tracking-tight text-gray-600 uppercase'>
                    {m.roleName.replace(/_/g, ' ')}
                  </span>
                </td>
                <td className='px-8 py-6 font-bold text-gray-700'>
                  {m.oldUserName}
                </td>
                <td className='px-8 py-6'>
                  {m.newUserId ? (
                    <div className='flex items-center gap-3'>
                      <div className='h-2 w-2 animate-pulse rounded-full bg-blue-500'></div>
                      <span className='font-black text-blue-700'>
                        {m.newUserName}
                      </span>
                    </div>
                  ) : (
                    <span className='text-sm text-gray-300 italic'>
                      Remains unchanged
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* SECTION 3: SIGNATURE */}
      <div className='rounded-3xl border border-gray-100 bg-white p-8 shadow-sm'>
        <div className='mb-6 flex items-center gap-2 font-bold text-gray-800'>
          <FileSignature size={22} className='text-orange-500' />
          President Digital Signature
        </div>
        <div className='flex justify-center rounded-[32px] border border-dashed border-gray-200 bg-gray-50/50 p-10'>
          <img
            src={request.signatureUrl}
            className='h-48 cursor-zoom-in object-contain mix-blend-multiply transition-transform duration-300 hover:scale-110'
            alt='Digital Signature'
          />
        </div>
        <p className='mt-5 text-center text-[11px] font-medium tracking-widest text-gray-400 uppercase'>
          Verified Document Signature
        </p>
      </div>

      {/* POPUP XÁC NHẬN TỪ CHỐI */}
      <ReasonPopup
        show={showRejectPopup}
        onClose={() => setShowRejectPopup(false)}
        onConfirm={handleConfirmReject}
        isSubmitting={submitting}
        title='Reject Change Request'
        description='Are you sure you want to reject this personnel update? Please state the reason for the club to understand.'
        placeholder='e.g., The successor does not meet the eligibility requirements...'
        confirmText='Reject Now'
        confirmColor='bg-red-600'
      />
    </div>
  );
}
