import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';

// Mock data
const mockEventData = {
  id: 1,
  title: 'Tên sự kiện',
  clubName: '<Tên CLB>',
  dateRange: 'dd/mm/YY - dd/mm/YY',
  status: 'pending',
  description:
    'Trong trường hợp nhóm này bị điều tra bởi các cơ quan trực thuộc bộ công an, tôi không định mình không liên quan tới nhóm này.. .',
  fullDescription:
    'Trong trường hợp nhóm này bị điều tra bởi các cơ quan trực thuộc bộ công an (hoặc các tổ chức chính trị tương tự phục vụ cho nhà nước CHXHCNVN), tôi không định mình không liên quan tới nhóm này.  Tôi không rõ tại sao mình lại có mặt ở đây vào thời điểm này, có lẽ tài khoản của tôi đã được thêm bởi một bên thứ ba.',
  image: 'https://picsum.photos/400/300',
};

const TABS = [
  { key: 'edit', label: 'Chỉnh sửa' },
  { key: 'attendance', label: 'Điểm danh' },
  { key: 'report', label: 'Báo cáo' },
];

export default function EventDetail() {
  const navigate = useNavigate();
  const { id: eventId } = useParams();

  const [activeTab, setActiveTab] = useState('edit');
  const [eventData, setEventData] = useState(mockEventData);

  const handleBack = () => {
    navigate(-1);
  };

  const handleApprove = () => {
    console.log('Approve event:', eventId);
    setEventData((prev) => ({ ...prev, status: 'approved' }));
  };

  const handleReject = () => {
    console. log('Reject event:', eventId);
    setEventData((prev) => ({ ...prev, status: 'rejected' }));
  };

  const renderStatus = () => {
    const statusConfig = {
      approved: { bg: 'bg-green-100', text: 'text-green-700', label: 'Đã duyệt' },
      rejected: { bg: 'bg-red-100', text: 'text-red-700', label: 'Từ chối' },
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'Chờ duyệt' },
    };
    const config = statusConfig[eventData.status] || statusConfig.pending;
    
    return (
      <span className={`rounded-full ${config.bg} px-3 py-1 text-sm ${config.text}`}>
        {config.label}
      </span>
    );
  };

  return (
    <div className="p-4 sm:p-6">
      {/* Back button */}
      <button
        onClick={handleBack}
        className="mb-4 flex items-center gap-1 text-sm text-blue-600 hover:underline"
      >
        <ArrowLeft size={16} />
        <span>Back to event</span>
      </button>

      {/* Title */}
      <h1 className="mb-4 text-xl font-semibold text-gray-800">
        Quản lý sự kiện: {eventData.title}
      </h1>

      {/* Tabs */}
      <div className="mb-6 flex gap-2">
        {TABS. map((tab) => (
          <button
            key={tab. key}
            onClick={() => setActiveTab(tab.key)}
            className={`rounded-full border px-4 py-1. 5 text-sm transition-colors ${
              activeTab === tab. key
                ? 'border-gray-800 bg-gray-800 text-white'
                : 'border-gray-300 bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab: Chỉnh sửa */}
      {activeTab === 'edit' && (
        <div className="space-y-6">
          {/* Event Info Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1">
              <p className="text-xs text-gray-500">Tên CLB</p>
              <p className="font-medium text-gray-800">{eventData.clubName}</p>
              <p className="text-sm text-gray-500">{eventData.dateRange}</p>
            </div>
            <div className="text-left sm:text-right">
              <p className="mb-1 text-xs text-gray-500">Trạng thái</p>
              {renderStatus()}
            </div>
          </div>

          {/* Description Preview */}
          <p className="text-sm leading-relaxed text-gray-600">
            {eventData.description}
          </p>

          {/* Event Image */}
          <div className="flex justify-center">
            <div className="w-full max-w-sm overflow-hidden rounded-xl shadow-lg">
              <img
                src={eventData. image}
                alt={eventData.title}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

          {/* Full Description */}
          <p className="text-sm leading-relaxed text-gray-600">
            {eventData.fullDescription}
          </p>

          {/* Action Buttons */}
          {eventData.status === 'pending' && (
            <div className="flex flex-wrap gap-3 pt-4">
              <button
                onClick={handleApprove}
                className="rounded-full bg-green-600 px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-green-700"
              >
                Duyệt sự kiện
              </button>
              <button
                onClick={handleReject}
                className="rounded-full border border-red-500 px-6 py-2 text-sm font-medium text-red-500 transition-colors hover:bg-red-50"
              >
                Từ chối
              </button>
            </div>
          )}
        </div>
      )}

      {/* Tab: Điểm danh */}
      {activeTab === 'attendance' && (
        <div className="rounded-lg border border-dashed border-gray-300 bg-gray-50 p-8 text-center">
          <p className="text-gray-500">Nội dung Điểm danh sẽ hiển thị ở đây</p>
        </div>
      )}

      {/* Tab: Báo cáo */}
      {activeTab === 'report' && (
        <div className="rounded-lg border border-dashed border-gray-300 bg-gray-50 p-8 text-center">
          <p className="text-gray-500">Nội dung Báo cáo sẽ hiển thị ở đây</p>
        </div>
      )}
    </div>
  );
}