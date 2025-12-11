import { useCallback, useEffect, useState } from 'react';
import {
  FaArrowLeft,
  FaCheckCircle,
  FaFilePdf,
  FaLink,
  FaRegComment,
  FaTimesCircle,
  FaUser,
} from 'react-icons/fa';
import { useNavigate, useParams } from 'react-router-dom';
import { clubService } from '../../../../services/clubService'; // Đảm bảo đúng đường dẫn

// Component con để hiển thị link tài liệu (Giữ nguyên)
const DocumentLink = ({ url, fileName, type }) => (
  <a
    href={url}
    target='_blank'
    rel='noopener noreferrer'
    className='flex items-center rounded-xl border border-gray-200 bg-gray-50 p-3 text-blue-600 transition duration-150 hover:bg-gray-100 hover:text-blue-800'
  >
    {type === 'PDF' ? (
      <FaFilePdf className='mr-3 h-5 w-5 text-red-500' />
    ) : (
      <FaLink className='mr-3 h-5 w-5 text-blue-500' />
    )}
    <span className='truncate text-sm font-medium'>{fileName}</span>
  </a>
);

// Component con cho các khối thông tin (Card) (Giữ nguyên)
const InfoCard = ({ title, children, icon: Icon, className = '' }) => (
  <div
    className={`rounded-xl border border-gray-200 bg-white p-6 shadow-sm ${className}`}
  >
    <div className='mb-4 flex items-center border-b pb-2'>
      {Icon && <Icon className='mr-3 h-6 w-6 text-blue-600' />}
      <h3 className='text-xl font-bold text-gray-800'>{title}</h3>
    </div>
    <div className='text-base leading-relaxed text-gray-700'>{children}</div>
  </div>
);

export default function AcceptClub() {
  const { id } = useParams(); // Lấy ID từ URL
  const navigate = useNavigate();

  const [club, setClub] = useState(null);
  const [status, setStatus] = useState('PENDING');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false); // Ngăn chặn double click

  // 1. FETCH DỮ LIỆU CHI TIẾT
  useEffect(() => {
    const fetchClubDetail = async () => {
      try {
        setLoading(true);
        const data = await clubService.fetchDetailPendingClubs(id);
        setClub(data);
        setStatus(data.status); // Cập nhật status từ API
      } catch (err) {
        setError('Không thể tải chi tiết CLB.');
        console.error('Fetch Club Detail Error:', err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchClubDetail();
    }
  }, [id]);

  // Hàm xử lý chung cho Approve/Reject
  const handleAction = useCallback(
    async actionType => {
      if (!id || isSubmitting) return;

      setIsSubmitting(true);
      setError(null);

      try {
        let response;
        if (actionType === 'approve') {
          response = await clubService.approveClub(id);
        } else if (actionType === 'reject') {
          response = await clubService.rejectClub(id);
        }

        // Cập nhật trạng thái và có thể điều hướng
        if (response && response.status) {
          setStatus(response.status);
          // Có thể thêm thông báo thành công ở đây
        } else {
          throw new Error(
            `Thao tác thất bại: API không trả về trạng thái mới.`
          );
        }
      } catch (err) {
        setError(
          `Thực hiện thao tác ${actionType} thất bại: ${err.message || 'Lỗi mạng.'}`
        );
        console.error(err);
      } finally {
        setIsSubmitting(false);
      }
    },
    [id, isSubmitting]
  );

  const handleApprove = () => handleAction('approve');
  const handleReject = () => handleAction('reject');

  const handleBack = e => {
    e.preventDefault();
    navigate(-1);
  };

  if (loading) {
    return (
      <div className='p-6 text-center text-lg'>Đang tải thông tin CLB...</div>
    );
  }

  if (error) {
    return (
      <div className='p-6 text-center text-lg text-red-600'>Lỗi: {error}</div>
    );
  }

  if (!club) {
    return (
      <div className='p-6 text-center text-lg'>
        Không tìm thấy thông tin CLB.
      </div>
    );
  }

  // --- Trích xuất dữ liệu ---
  const leaderMember =
    club.members?.find(m => m.clubRole === 'Leader') || club.members?.[0];
  const leaderName =
    leaderMember?.name || `ID: ${club.founderId?.substring(0, 8)}`;
  const ruleDocument = club.documents?.find(doc => doc.type === 'RULE');
  const planDocument = club.documents?.find(doc => doc.type === 'PLAN');
  const isPending = status === 'PENDING';

  return (
    <div className='w-full'>
      {/* Header: Back button */}
      <div className='mb-6 flex items-center'>
        <a
          href='#'
          onClick={handleBack}
          className='flex items-center text-gray-600 transition duration-200 hover:text-blue-600'
        >
          <FaArrowLeft className='mr-2' /> Quay lại danh sách CLB
        </a>
      </div>

      {/* Thông báo lỗi/trạng thái */}
      {error && (
        <div className='mb-4 rounded-lg border border-red-300 bg-red-100 p-3 text-red-700'>
          {error}
        </div>
      )}

      {/* Main Info Header & Action Buttons */}
      <div className='mb-8 flex items-center justify-between rounded-xl border border-gray-100 bg-white p-8 shadow-xl'>
        <div className='flex items-center'>
          <img
            src={club.avatarUrl || 'https://via.placeholder.com/96?text=CLB'}
            alt='Club Avatar'
            className='mr-6 h-28 w-28 rounded-full border-4 border-blue-500 object-cover shadow-lg'
          />
          <div>
            <h1 className='text-4xl font-extrabold text-gray-900'>
              {club.name || 'CLB Mới'}
            </h1>
            <p className='mt-1 text-lg text-gray-600'>
              Người sáng lập:{' '}
              <span className='font-semibold'>{leaderName}</span> • Mã CLB:{' '}
              <span className='ml-2 font-mono text-sm text-blue-500'>
                {club.id || 'N/A'}
              </span>
            </p>
          </div>
        </div>

        {/* Action Buttons / Status */}
        <div className='flex space-x-4'>
          {isPending ? (
            <>
              <button
                onClick={handleApprove}
                disabled={isSubmitting}
                className='flex items-center rounded-lg bg-green-600 px-6 py-3 font-semibold text-white shadow-md transition duration-300 hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-400'
              >
                {isSubmitting ? (
                  'Đang duyệt...'
                ) : (
                  <>
                    <FaCheckCircle className='mr-2' /> Duyệt
                  </>
                )}
              </button>
              <button
                onClick={handleReject}
                disabled={isSubmitting}
                className='flex items-center rounded-lg bg-red-600 px-6 py-3 font-semibold text-white shadow-md transition duration-300 hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-gray-400'
              >
                {isSubmitting ? (
                  'Đang từ chối...'
                ) : (
                  <>
                    <FaTimesCircle className='mr-2' /> Từ chối
                  </>
                )}
              </button>
            </>
          ) : (
            <span
              className={`rounded-lg px-6 py-3 text-lg font-bold shadow-inner ${status === 'APPROVED' ? 'border border-green-300 bg-green-100 text-green-700' : 'border border-red-300 bg-red-100 text-red-700'}`}
            >
              Đã {status === 'APPROVED' ? 'Duyệt' : 'Từ chối'}
            </span>
          )}
        </div>
      </div>

      {/* Club Details: Grid Layout (Giữ nguyên UI) */}
      <div className='grid grid-cols-1 gap-6 md:grid-cols-3'>
        <div className='space-y-6 md:col-span-2'>
          <InfoCard title='Giới thiệu' icon={FaRegComment}>
            <p className='whitespace-pre-wrap'>
              {club.introduction || 'Không có mô tả.'}
            </p>
          </InfoCard>

          <InfoCard title='Mục đích' icon={FaCheckCircle}>
            <p className='whitespace-pre-wrap'>
              {club.purpose || 'Chưa cung cấp mục đích.'}
            </p>
          </InfoCard>

          <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
            <InfoCard title='Nội quy CLB' icon={FaFilePdf}>
              {ruleDocument ? (
                <DocumentLink
                  url={ruleDocument.fileURL}
                  fileName={ruleDocument.fileName}
                  type='PDF'
                />
              ) : (
                <p className='text-gray-500 italic'>
                  {club.rule || 'Không có tài liệu/nội dung nội quy.'}
                </p>
              )}
            </InfoCard>

            <InfoCard title='Tài liệu khác (Kế hoạch/Đăng ký)' icon={FaLink}>
              {planDocument ? (
                <DocumentLink
                  url={planDocument.fileURL}
                  fileName={planDocument.fileName}
                  type='PDF'
                />
              ) : (
                <p className='text-gray-500 italic'>
                  Chưa cung cấp file kế hoạch.
                </p>
              )}
            </InfoCard>
          </div>
        </div>

        <div className='md:col-span-1'>
          <InfoCard
            title={`Thành viên đăng ký (${club.members?.length || 0})`}
            icon={FaUser}
            className='h-full'
          >
            <ul className='space-y-4'>
              {club.members?.map((member, index) => (
                <li key={index} className='flex items-center text-gray-800'>
                  <FaUser className='mr-3 h-5 w-5 text-gray-500' />
                  <span className='font-medium'>
                    {member.name ||
                      `User ID: ${member.userId?.substring(0, 8)}`}
                  </span>
                  {member.clubRole === 'Leader' && (
                    <span className='ml-2 rounded-full bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-700'>
                      Leader
                    </span>
                  )}
                </li>
              )) || (
                <p className='text-gray-500 italic'>
                  Chưa có thành viên nào được liệt kê.
                </p>
              )}
            </ul>
          </InfoCard>
        </div>
      </div>
    </div>
  );
}
