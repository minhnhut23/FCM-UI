import { useCallback, useEffect, useState } from 'react';
import { FaArrowLeft, FaFilePdf, FaLink, FaUser } from 'react-icons/fa';
import { useNavigate, useParams } from 'react-router-dom';
import { clubService } from '../../../../services/clubService';

// DocumentLink: Nền trắng, viền rất nhạt, hover lên màu xanh nhẹ
const DocumentLink = ({ url, fileName, type }) => (
  <a
    href={url}
    target='_blank'
    rel='noopener noreferrer'
    // Thay đổi: bg-white, border-gray-100, shadow-sm. Hover: border-blue-200 bg-blue-50
    className='group flex items-center rounded-2xl border border-gray-100 bg-white p-4 text-gray-700 shadow-sm transition duration-200 hover:border-blue-200 hover:bg-blue-50/30'
  >
    <div className='mr-4 flex h-10 w-10 items-center justify-center rounded-full bg-gray-50 group-hover:bg-white'>
      {type === 'PDF' ? (
        <FaFilePdf className='h-5 w-5 text-red-500' />
      ) : (
        <FaLink className='h-5 w-5 text-blue-500' />
      )}
    </div>
    <span className='truncate text-sm font-medium'>{fileName}</span>
  </a>
);

// InfoCard: Nền trắng, đổ bóng mềm hơn, bỏ viền xám đậm
const InfoCard = ({ title, children, className = '' }) => (
  // Thay đổi: shadow-md (bóng mềm), ring-1 ring-gray-50 (viền siêu mỏng) thay vì border-slate-200
  <div
    className={`rounded-3xl bg-white p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] ring-1 ring-gray-50 ${className}`}
  >
    <div className='mb-5 border-b border-gray-100 pb-3'>
      <h3 className='text-lg font-bold text-gray-900'>{title}</h3>
    </div>
    <div className='leading-relaxed text-gray-700'>{children}</div>
  </div>
);

export default function AcceptClub() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [club, setClub] = useState(null);
  const [status, setStatus] = useState('PENDING');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchClubDetail = async () => {
      try {
        setLoading(true);
        const data = await clubService.fetchDetailPendingClubs(id);
        setClub(data);
        setStatus(data.status);
      } catch (err) {
        setError('Lỗi hệ thống: Không thể tải dữ liệu.');
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchClubDetail();
  }, [id]);

  const handleAction = useCallback(
    async actionType => {
      if (!id || isSubmitting) return;
      const confirmMsg =
        actionType === 'approve'
          ? 'Duyệt tổ chức này?'
          : 'Từ chối đơn đăng ký này?';
      if (!window.confirm(confirmMsg)) return;

      setIsSubmitting(true);
      try {
        let response;
        if (actionType === 'approve')
          response = await clubService.approveClub(id);
        else response = await clubService.rejectClub(id);

        if (response?.status) setStatus(response.status);
      } catch (err) {
        setError(`Lỗi: ${err.message || 'Lỗi kết nối.'}`);
      } finally {
        setIsSubmitting(false);
      }
    },
    [id, isSubmitting]
  );

  if (loading)
    return (
      <div className='p-20 text-center font-medium text-gray-400'>
        Đang tải dữ liệu...
      </div>
    );
  if (!club)
    return <div className='p-20 text-center'>Không tìm thấy thông tin.</div>;

  const leaderMember =
    club?.members?.find(m => m.clubRole === 'Leader') || club?.members?.[0];
  const leaderName = leaderMember?.name || 'Chưa rõ';
  const ruleDocument = club?.documents?.find(doc => doc.type === 'RULE');
  const planDocument = club?.documents?.find(doc => doc.type === 'PLAN');
  const isPending = status === 'PENDING';

  return (
    // Thay đổi: Nền tổng thể là bg-white thay vì bg-slate-50
    <div className='min-h-screen w-full bg-white p-6 md:p-8'>
      {/* Nút quay lại */}
      <button
        onClick={() => navigate(-1)}
        className='mb-8 flex items-center pl-2 font-semibold text-gray-500 transition-colors hover:text-blue-600'
      >
        <FaArrowLeft className='mr-2' /> Quay lại danh sách
      </button>

      {/* Header chính: Sáng hơn, bóng đổ sâu hơn */}
      <div className='mb-10 rounded-3xl bg-white p-8 shadow-[0_20px_50px_rgb(0,0,0,0.07)] ring-1 ring-gray-50'>
        <div className='flex flex-col justify-between gap-8 md:flex-row md:items-center'>
          <div className='flex items-center'>
            {/* Avatar: Viền trắng tinh */}
            <img
              src={club.avatarUrl || 'https://via.placeholder.com/150'}
              alt='Club Logo'
              className='mr-8 h-36 w-36 rounded-full border-1 border-white object-cover shadow-lg'
            />
            <div>
              <h1 className='text-4xl font-black text-gray-900'>
                {club.name || 'Tên tổ chức'}
              </h1>
              <p className='mt-3 text-lg text-gray-500'>
                Người sáng lập:{' '}
                <span className='font-bold text-blue-600'>{leaderName}</span>
              </p>
            </div>
          </div>

          {/* Nút hành động */}
          <div className='flex space-x-3'>
            {isPending ? (
              <>
                <button
                  onClick={() => handleAction('reject')}
                  disabled={isSubmitting}
                  className='rounded-2xl bg-red-500 px-8 py-3.5 font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-red-600 hover:shadow-lg disabled:bg-gray-300'
                >
                  Reject
                </button>
                <button
                  onClick={() => handleAction('approve')}
                  disabled={isSubmitting}
                  className='rounded-2xl bg-blue-600 px-8 py-3.5 font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg disabled:bg-gray-300'
                >
                  Approve
                </button>
              </>
            ) : (
              <div
                className={`rounded-2xl border-2 px-8 py-3.5 text-lg font-bold ${
                  status === 'APPROVED'
                    ? 'border-green-200 bg-green-50 text-green-700'
                    : 'border-red-200 bg-red-50 text-red-700'
                }`}
              >
                {status === 'APPROVED' ? 'Đã duyệt' : 'Đã từ chối'}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Lưới nội dung chi tiết */}
      <div className='grid grid-cols-1 gap-8 md:grid-cols-3'>
        <div className='space-y-8 md:col-span-2'>
          <InfoCard title='Giới thiệu tổ chức'>
            <p className='whitespace-pre-wrap text-gray-700'>
              {club.introduction || 'Chưa có mô tả.'}
            </p>
          </InfoCard>

          <InfoCard title='Mục tiêu hoạt động'>
            <p className='whitespace-pre-wrap text-gray-700'>
              {club.purpose || 'Chưa có thông tin mục tiêu.'}
            </p>
          </InfoCard>

          <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
            <InfoCard title='Nội quy tổ chức'>
              {ruleDocument ? (
                <DocumentLink
                  url={ruleDocument.fileURL}
                  fileName={ruleDocument.fileName}
                  type='PDF'
                />
              ) : (
                <p className='text-gray-400 italic'>Chưa đính kèm nội quy.</p>
              )}
            </InfoCard>

            <InfoCard title='Kế hoạch hoạt động'>
              {planDocument ? (
                <DocumentLink
                  url={planDocument.fileURL}
                  fileName={planDocument.fileName}
                  type='PDF'
                />
              ) : (
                <p className='text-gray-400 italic'>Chưa có file kế hoạch.</p>
              )}
            </InfoCard>
          </div>
        </div>

        {/* Cột danh sách thành viên */}
        <div className='md:col-span-1'>
          <InfoCard
            title={`Thành viên đăng ký (${club.members?.length || 0})`}
            className='h-full'
          >
            <ul className='mt-2 space-y-4'>
              {club.members?.map((member, index) => (
                <li
                  key={index}
                  className='flex items-center justify-between border-b border-gray-100 pb-3 last:border-0'
                >
                  <div className='flex items-center'>
                    <div className='mr-3 flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-500'>
                      <FaUser size={14} />
                    </div>
                    <span className='font-medium text-gray-800'>
                      {member.name}
                    </span>
                  </div>
                  {member.clubRole === 'Leader' && (
                    <span className='rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-600'>
                      Leader
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </InfoCard>
        </div>
      </div>
    </div>
  );
}
