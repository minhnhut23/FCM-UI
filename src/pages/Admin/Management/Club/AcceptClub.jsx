import { useEffect, useState } from 'react';
import { FaArrowLeft, FaSignature, FaUser } from 'react-icons/fa';
import { useNavigate, useParams } from 'react-router-dom';
import ReasonPopup from '../../../../components/club/ReasonPopup';
import { clubService } from '../../../../services/clubService';
import { userService } from '../../../../services/userService';

const InfoCard = ({ title, children, className = '' }) => (
  <div
    className={`rounded-2xl border border-gray-100 bg-white p-6 shadow-sm ${className}`}
  >
    <div className='mb-4 flex items-center justify-between border-b border-gray-50 pb-2'>
      <h3 className='text-md font-semibold text-gray-800'>{title}</h3>
    </div>
    <div className='text-sm leading-relaxed text-gray-600'>{children}</div>
  </div>
);

export default function AcceptClub() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [club, setClub] = useState(null);
  const [status, setStatus] = useState('PENDING');
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showRejectPopup, setShowRejectPopup] = useState(false);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);
        const clubData = await clubService.fetchDetailPendingClubs(id);

        // 1. Lấy thông tin Founder
        let founderName = 'Unknown';
        if (clubData.founderId) {
          try {
            const founderInfo = await userService.getUserById(
              clubData.founderId
            );
            founderName = founderInfo.name;
          } catch (err) {
            console.error('Founder fetch failed', err);
          }
        }

        // 2. Lấy thông tin thành viên (Name + Role)
        const enrichedMembers = await Promise.all(
          (clubData.members || []).map(async member => {
            try {
              const [roleInfo, userInfo] = await Promise.all([
                clubService.fetchRoleDetail(member.clubRole),
                userService.getUserById(member.userId),
              ]);

              return {
                ...member,
                name: userInfo.name,
                displayRole: roleInfo.name,
              };
            } catch (err) {
              return { ...member, name: 'Unknown User', displayRole: 'MEMBER' };
            }
          })
        );

        setClub({ ...clubData, founderName, members: enrichedMembers });
        setStatus(clubData.status?.toUpperCase() || 'PENDING');
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchDetail();
  }, [id]);

  const handleApprove = async () => {
    if (!window.confirm('Confirm APPROVE this organization?')) return;
    setIsSubmitting(true);
    try {
      await clubService.approveClub(id);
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
      await clubService.rejectClub(id, reason);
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
      <div className='p-20 text-center text-sm font-medium text-gray-400 italic'>
        Loading profile...
      </div>
    );
  if (!club)
    return <div className='p-20 text-center text-sm'>No data found.</div>;

  return (
    <div className='mx-auto max-w-6xl bg-white p-4'>
      <button
        onClick={() => navigate(-1)}
        className='mb-6 flex items-center text-xs font-semibold tracking-wide text-gray-500 uppercase transition-colors hover:text-blue-600'
      >
        <FaArrowLeft className='mr-2' /> Back to list
      </button>

      <div className='space-y-6'>
        {/* Header Section */}
        <div className='flex flex-col items-center justify-between rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:flex-row'>
          <div className='flex flex-col items-center md:flex-row'>
            <img
              src={club.avatarUrl || 'https://via.placeholder.com/150'}
              alt='Avatar'
              className='mb-4 h-24 w-24 rounded-full border border-gray-100 object-cover md:mr-8 md:mb-0'
            />
            <div className='text-center md:text-left'>
              <h1 className='text-xl font-semibold text-gray-900'>
                {club.name || 'Organization Name'}
              </h1>
              <p className='mt-1 text-sm text-gray-500'>
                Founder:{' '}
                <span className='font-medium text-gray-800 underline decoration-blue-200 underline-offset-4'>
                  {club.founderName || 'Unknown'}
                </span>
              </p>
            </div>
          </div>

          <div className='mt-6 flex gap-3 md:mt-0'>
            {status === 'PENDING' ? (
              <>
                <button
                  onClick={() => setShowRejectPopup(true)}
                  disabled={isSubmitting}
                  className='rounded-lg border border-red-200 bg-white px-6 py-2.5 text-sm font-medium text-red-600 transition-all hover:bg-red-50 active:scale-95 disabled:opacity-50'
                >
                  Reject
                </button>
                <button
                  onClick={handleApprove}
                  disabled={isSubmitting}
                  className='rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-blue-700 active:scale-95 disabled:opacity-50'
                >
                  Approve
                </button>
              </>
            ) : (
              <div
                className={`rounded-lg border px-8 py-2.5 text-sm font-semibold tracking-wide ${status === 'APPROVED' ? 'border-green-100 bg-green-50 text-green-700' : 'border-red-100 bg-red-50 text-red-700'}`}
              >
                {status === 'APPROVED' ? '✓ APPROVED' : '✕ REJECTED'}
              </div>
            )}
          </div>
        </div>

        <div className='grid grid-cols-1 gap-6'>
          {/* Official Introduction */}
          <InfoCard title='Official Introduction'>
            <p className='whitespace-pre-wrap text-gray-600'>
              {club.introduction || 'No introduction available.'}
            </p>
          </InfoCard>

          {/* Regulations & Plan */}
          <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
            <InfoCard title='Regulations & Rules'>
              <div className='rounded-xl border border-gray-100 bg-gray-50 p-5'>
                <p className='text-xs leading-loose whitespace-pre-wrap text-gray-700'>
                  {club.rule || 'No regulations provided.'}
                </p>
              </div>
            </InfoCard>
            <InfoCard title='Action Plan'>
              <div className='rounded-xl border border-gray-100 bg-gray-50 p-5'>
                <p className='text-xs leading-loose whitespace-pre-wrap text-gray-700'>
                  {club.plan || 'No operating plan provided.'}
                </p>
              </div>
            </InfoCard>
          </div>

          {/* Member Roster - CHUYỂN THÀNH TỪNG DÒNG */}
          <InfoCard title={`Founding Members (${club.members?.length || 0})`}>
            <div className='overflow-hidden rounded-xl border border-gray-100'>
              <div className='grid grid-cols-12 border-b border-gray-100 bg-gray-50/50 px-6 py-3 text-[10px] font-bold tracking-widest text-gray-400 uppercase'>
                <div className='col-span-1'>No.</div>
                <div className='col-span-7'>Full Name</div>
                <div className='col-span-4'>Organization Role</div>
              </div>
              <div className='divide-y divide-gray-50'>
                {club.members?.map((member, index) => (
                  <div
                    key={index}
                    className='group grid grid-cols-12 items-center px-6 py-4 transition-colors hover:bg-blue-50/30'
                  >
                    <div className='col-span-1 text-xs font-medium text-gray-400'>
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    <div className='col-span-7 flex items-center'>
                      <div className='mr-3 flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 text-gray-400 transition-colors group-hover:bg-white group-hover:text-blue-500'>
                        <FaUser size={10} />
                      </div>
                      <span className='text-sm font-semibold text-gray-700 transition-colors group-hover:text-blue-600'>
                        {member.name}
                      </span>
                    </div>
                    <div className='col-span-4'>
                      <span className='inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-blue-600 uppercase'>
                        {member.displayRole}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </InfoCard>

          {/* Expanded Signature Section */}
          <InfoCard title='Verification & Digital Signature'>
            <div className='flex flex-col items-center justify-center py-6'>
              <div className='relative flex h-48 w-full max-w-2xl items-center justify-center overflow-hidden rounded-2xl border border-dashed border-gray-200 bg-gray-50 transition-all hover:border-gray-300'>
                {club.signatureUrl ? (
                  <img
                    src={club.signatureUrl}
                    alt='President Signature'
                    className='max-h-full max-w-full object-contain opacity-90 mix-blend-multiply'
                  />
                ) : (
                  <div className='text-center'>
                    <FaSignature
                      className='mx-auto mb-2 text-gray-200'
                      size={32}
                    />
                    <span className='text-xs text-gray-300 italic'>
                      No signature found
                    </span>
                  </div>
                )}
                <div className='absolute right-12 bottom-6 left-12 border-b border-gray-200'></div>
              </div>
              <div className='mt-6 text-center'>
                <p className='text-sm font-semibold tracking-widest text-gray-800 uppercase'>
                  {club.founderName}
                </p>
                <p className='mt-1 text-[10px] font-medium tracking-[0.2em] text-gray-400 uppercase italic'>
                  Founder & Club President
                </p>
                <p className='mt-4 text-[9px] text-gray-300 uppercase'>
                  Digitally signed for organization establishment
                </p>
              </div>
            </div>
          </InfoCard>
        </div>
      </div>

      <ReasonPopup
        show={showRejectPopup}
        onClose={() => setShowRejectPopup(false)}
        onConfirm={handleRejectConfirm}
        isSubmitting={isSubmitting}
        title='Reject Application'
        description={`Please provide a specific reason for rejecting "${club.name}".`}
        confirmText='Confirm Rejection'
        confirmColor='bg-red-600'
        placeholder='e.g., Content does not meet university standards...'
      />
    </div>
  );
}
