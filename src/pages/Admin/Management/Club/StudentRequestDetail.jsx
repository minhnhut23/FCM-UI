import { useEffect, useState } from 'react';
import {
  FaCheckCircle,
  FaClock,
  FaSignature,
  FaTimesCircle,
  FaUser,
} from 'react-icons/fa';
import { useParams } from 'react-router-dom';
import BackButton from '../../../../components/common/Frame/AttachedItem/BackButton';
import { clubService } from '../../../../services/clubService';
import { userService } from '../../../../services/userService';

// --- Card thông tin ---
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

export default function StudentRequestDetail() {
  const { id } = useParams();
  const [club, setClub] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);
        // Reuse service fetch giống bên Admin
        const clubData = await clubService.fetchDetailPendingClubs(id);

        // 1. Fetch thông tin Founder (Chủ tịch)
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

        // 2. Fetch chi tiết tên và role của từng thành viên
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
      } catch (err) {
        console.error('Error fetching request detail:', err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchDetail();
  }, [id]);

  if (loading)
    return (
      <div className='flex h-screen items-center justify-center text-gray-400 italic'>
        <div className='animate-pulse'>Loading your request profile...</div>
      </div>
    );

  if (!club)
    return (
      <div className='p-20 text-center text-gray-500'>
        Request data not found.
      </div>
    );

  // --- Logic hiển thị Badge Trạng thái ---
  const renderStatusBadge = () => {
    const status = club.status?.toUpperCase() || 'PENDING';
    switch (status) {
      case 'APPROVED':
        return (
          <div className='flex items-center gap-2 rounded-full border border-green-100 bg-green-50 px-6 py-2 text-sm font-bold text-green-700'>
            <FaCheckCircle /> APPROVED
          </div>
        );
      case 'REJECTED':
        return (
          <div className='flex items-center gap-2 rounded-full border border-red-100 bg-red-50 px-6 py-2 text-sm font-bold text-red-700'>
            <FaTimesCircle /> REJECTED
          </div>
        );
      default:
        return (
          <div className='flex items-center gap-2 rounded-full border border-yellow-100 bg-yellow-50 px-6 py-2 text-sm font-bold text-yellow-700'>
            <FaClock className='animate-spin-slow' /> PENDING REVIEW
          </div>
        );
    }
  };

  return (
    <div className='mx-auto max-w-6xl bg-white p-4 pb-20'>
      <BackButton />

      <div className='space-y-6'>
        {/* Header Section */}
        <div className='flex flex-col items-center justify-between rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:flex-row'>
          <div className='flex flex-col items-center md:flex-row'>
            <img
              src={club.avatarUrl || 'https://via.placeholder.com/150'}
              alt='Club Avatar'
              className='mb-4 h-24 w-24 rounded-2xl border border-gray-100 object-cover shadow-sm md:mr-8 md:mb-0'
            />
            <div className='text-center md:text-left'>
              <div className='flex items-center gap-3'>
                <h1 className='text-2xl font-bold text-gray-900'>
                  {club.name}
                </h1>
              </div>
              <p className='mt-1 text-sm text-gray-500'>
                Submitted by:{' '}
                <span className='font-semibold text-blue-600'>
                  {club.founderName}
                </span>
              </p>
            </div>
          </div>

          <div className='mt-6 md:mt-0'>{renderStatusBadge()}</div>
        </div>

        {/* Nội dung chi tiết */}
        <div className='grid grid-cols-1 gap-6'>
          <InfoCard title='Introduction'>
            <p className='whitespace-pre-wrap text-gray-600'>
              {club.introduction || 'No introduction provided.'}
            </p>
          </InfoCard>

          <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
            <InfoCard title='Club Regulations'>
              <div className='rounded-xl border border-gray-100 bg-gray-50 p-5'>
                <p className='text-xs leading-relaxed whitespace-pre-wrap text-gray-700'>
                  {club.rule || 'N/A'}
                </p>
              </div>
            </InfoCard>

            <InfoCard title='Future Action Plan'>
              <div className='rounded-xl border border-gray-100 bg-gray-50 p-5'>
                <p className='text-xs leading-relaxed whitespace-pre-wrap text-gray-700'>
                  {club.plan || 'N/A'}
                </p>
              </div>
            </InfoCard>
          </div>

          {/* Table Members */}
          <InfoCard
            title={`Founding Members List (${club.members?.length || 0})`}
          >
            <div className='overflow-hidden rounded-xl border border-gray-100'>
              <div className='grid grid-cols-12 bg-gray-50 px-6 py-3 text-[10px] font-bold tracking-widest text-gray-400 uppercase'>
                <div className='col-span-1'>#</div>
                <div className='col-span-7'>Member Name</div>
                <div className='col-span-4'>Role</div>
              </div>
              <div className='divide-y divide-gray-50'>
                {club.members?.map((member, index) => (
                  <div
                    key={index}
                    className='grid grid-cols-12 items-center px-6 py-4 transition-colors hover:bg-gray-50/50'
                  >
                    <div className='col-span-1 text-xs text-gray-400'>
                      {index + 1}
                    </div>
                    <div className='col-span-7 flex items-center gap-3'>
                      <div className='flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-blue-500'>
                        <FaUser size={12} />
                      </div>
                      <span className='text-sm font-semibold text-gray-700'>
                        {member.name}
                      </span>
                    </div>
                    <div className='col-span-4'>
                      <span className='rounded-full bg-blue-100 px-3 py-1 text-[10px] font-bold text-blue-700 uppercase'>
                        {member.displayRole}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </InfoCard>

          {/* Signature View */}
          <InfoCard title='President Digital Signature'>
            <div className='flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-100 bg-gray-50 py-10'>
              {club.signatureUrl ? (
                <img
                  src={club.signatureUrl}
                  alt='Signature'
                  className='h-32 object-contain mix-blend-multiply'
                />
              ) : (
                <FaSignature className='text-gray-200' size={40} />
              )}
              <p className='mt-4 text-xs font-bold tracking-widest text-gray-400 uppercase'>
                {club.founderName}
              </p>
            </div>
          </InfoCard>

          {/* Hiển thị lý do nếu bị từ chối */}
          {club.status === 'REJECTED' && club.rejectReason && (
            <div className='rounded-2xl border border-red-200 bg-red-50 p-6 shadow-sm'>
              <h3 className='text-md mb-2 font-bold text-red-700'>
                Rejection Reason:
              </h3>
              <p className='text-sm text-red-600 italic'>{club.rejectReason}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
