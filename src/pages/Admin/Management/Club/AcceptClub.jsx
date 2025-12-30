import { useEffect, useState } from 'react';
import { FaArrowLeft, FaFilePdf, FaLink, FaUser } from 'react-icons/fa';
import { useNavigate, useParams } from 'react-router-dom';
import ReasonPopup from '../../../../components/club/ReasonPopup';
import { clubService } from '../../../../services/clubService';

// Component con hiển thị tài liệu
const DocumentLink = ({ url, fileName, type }) => (
  <a
    href={url}
    target='_blank'
    rel='noopener noreferrer'
    className='group flex items-center rounded-2xl border border-gray-100 bg-white p-4 text-gray-700 transition-all hover:border-blue-300 hover:shadow-md'
  >
    <div className='mr-4 flex h-10 w-10 items-center justify-center rounded-full bg-gray-50 text-gray-400 group-hover:bg-blue-50 group-hover:text-blue-500'>
      {type === 'PDF' ? <FaFilePdf size={18} /> : <FaLink size={18} />}
    </div>
    <span className='truncate text-sm font-semibold'>{fileName}</span>
  </a>
);

// Card chứa thông tin chung
const InfoCard = ({ title, children, className = '' }) => (
  <div
    className={`rounded-[32px] border border-gray-50 bg-white p-8 shadow-[0_8px_30px_rgb(0,0,0,0.03)] ${className}`}
  >
    <div className='mb-6 border-b border-gray-50 pb-3'>
      <h3 className='text-lg font-bold text-gray-900'>{title}</h3>
    </div>
    <div className='text-base leading-relaxed text-gray-600'>{children}</div>
  </div>
);

export default function AcceptClub() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [club, setClub] = useState(null);
  const [status, setStatus] = useState('PENDING');
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // State quản lý việc đóng/mở popup từ chối
  const [showRejectPopup, setShowRejectPopup] = useState(false);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);
        const data = await clubService.fetchDetailPendingClubs(id);
        setClub(data);
        setStatus(data.status?.toUpperCase() || 'PENDING');
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchDetail();
  }, [id]);

  // Xử lý phê duyệt (Approve)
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

  // Xử lý từ chối (Reject) sau khi đã nhập lý do vào popup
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
      <div className='p-20 text-center font-medium text-gray-400 italic'>
        Loading profile...
      </div>
    );
  if (!club) return <div className='p-20 text-center'>No data found.</div>;

  return (
    <div className='mx-auto max-w-6xl bg-white p-8 md:p-12'>
      {/* Nút quay lại */}
      <button
        onClick={() => navigate(-1)}
        className='mb-8 flex items-center text-sm font-bold text-gray-400 transition-colors hover:text-blue-600'
      >
        <FaArrowLeft className='mr-2' /> BACK TO LIST
      </button>

      <div className='space-y-8'>
        {/* Header: Thông tin avatar và các nút hành động */}
        <div className='flex flex-col items-center justify-between rounded-[40px] border border-gray-50 bg-white p-10 shadow-[0_15px_50px_rgb(0,0,0,0.05)] md:flex-row'>
          <div className='flex flex-col items-center md:flex-row'>
            <img
              src={club.avatarUrl || 'https://via.placeholder.com/150'}
              alt='Avatar'
              className='mb-6 h-32 w-32 rounded-full border-4 border-gray-50 object-cover shadow-lg md:mr-10 md:mb-0'
            />
            <div className='text-center md:text-left'>
              <h1 className='text-3xl font-black tracking-tight text-gray-900'>
                {club.name || 'Organization'}
              </h1>
              <p className='mt-2 text-lg text-gray-500'>
                Founder:{' '}
                <span className='font-bold text-blue-600'>
                  {club.founderName || 'Unknown'}
                </span>
              </p>
            </div>
          </div>

          <div className='mt-8 flex gap-4 md:mt-0'>
            {status === 'PENDING' ? (
              <>
                <button
                  onClick={() => setShowRejectPopup(true)}
                  disabled={isSubmitting}
                  className='rounded-2xl border-2 border-red-500 bg-white px-8 py-3 font-bold text-red-500 transition-all hover:bg-red-500 hover:text-white active:scale-95 disabled:opacity-50'
                >
                  Reject
                </button>
                <button
                  onClick={handleApprove}
                  disabled={isSubmitting}
                  className='rounded-2xl bg-blue-600 px-8 py-3 font-bold text-white shadow-lg shadow-blue-100 transition-all hover:bg-blue-700 active:scale-95 disabled:opacity-50'
                >
                  Approve
                </button>
              </>
            ) : (
              <div
                className={`rounded-2xl border-2 px-10 py-3 text-lg font-bold ${
                  status === 'APPROVED'
                    ? 'border-green-200 bg-green-50 text-green-600'
                    : 'border-red-200 bg-red-50 text-red-600'
                }`}
              >
                {status === 'APPROVED' ? '✓ APPROVED' : '✕ REJECTED'}
              </div>
            )}
          </div>
        </div>

        {/* Danh sách các thẻ thông tin chi tiết */}
        <div className='grid grid-cols-1 gap-8'>
          <InfoCard title='Official Introduction'>
            <p className='whitespace-pre-wrap'>
              {club.introduction || 'No introduction available.'}
            </p>
          </InfoCard>

          <div className='grid grid-cols-1 gap-8 md:grid-cols-2'>
            <InfoCard title='Regulations'>
              {club.documents
                ?.filter(d => d.type === 'RULE')
                .map((doc, i) => (
                  <DocumentLink
                    key={i}
                    url={doc.fileURL}
                    fileName={doc.fileName}
                    type='PDF'
                  />
                )) || <span className='text-gray-400 italic'>No files.</span>}
            </InfoCard>
            <InfoCard title='Operating Plan'>
              {club.documents
                ?.filter(d => d.type === 'PLAN')
                .map((doc, i) => (
                  <DocumentLink
                    key={i}
                    url={doc.fileURL}
                    fileName={doc.fileName}
                    type='PDF'
                  />
                )) || <span className='text-gray-400 italic'>No files.</span>}
            </InfoCard>
          </div>

          {/* Danh sách thành viên */}
          <InfoCard title={`Member Roster (${club.members?.length || 0})`}>
            <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4'>
              {club.members?.map((member, index) => (
                <div
                  key={index}
                  className='flex items-center rounded-2xl border border-gray-50/50 bg-gray-50/50 p-4'
                >
                  <div className='mr-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-300 shadow-sm'>
                    <FaUser size={14} />
                  </div>
                  <div className='min-w-0'>
                    <p className='truncate text-sm font-bold text-gray-800'>
                      {member.name}
                    </p>
                    <p className='text-[10px] font-black tracking-tighter text-blue-500 uppercase'>
                      {member.clubRole}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </InfoCard>
        </div>
      </div>

      {/* Popup từ chối - Đặt ở cuối trang */}
      <ReasonPopup
        show={showRejectPopup}
        onClose={() => setShowRejectPopup(false)}
        onConfirm={handleRejectConfirm}
        isSubmitting={isSubmitting}
        title='Reject Application'
        description={`Are you sure you want to reject "${club.name}"? Please provide a reason.`}
        confirmText='Confirm Rejection'
        confirmColor='bg-red-600'
        placeholder='e.g., Missing documents, goals are not suitable...'
      />
    </div>
  );
}
