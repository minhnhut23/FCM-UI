import { useState } from 'react';
import { IoChatbubbles, IoChevronBack, IoPeople } from 'react-icons/io5';

// Dữ liệu mẫu (thay thế bằng API data)
const dummyEvent = {
  eventName: 'Tên sự kiện',
  clubName: 'CLB Vũ trụ',
  status: 'Chờ duyệt',
  eventDate: '01/11/2025',
  startTime: '8AM 15/11/2025',
  endTime: '15/11/2025',
  // Nội dung dài có placeholder
  description:
    'Trong trường hợp nhóm này bị điều tra bởi các cơ quan trực thuộc bộ công an, tôi khẳng định mình không liên quan tới nhóm này. Tôi không rõ tại sao mình lại có mặt ở đây vào thời điểm này, có lẽ tài khoản của tôi đã được thêm bởi một bên thứ ba.',
  reason:
    'Trong trường hợp nhóm này bị điều tra bởi các cơ quan trực thuộc bộ công an.',
  plan: 'Trong trường hợp nhóm này bị điều tra bởi các cơ quan trực thuộc bộ công an.',
  imageUrl: 'https://i.imgur.com/example_gawr_gura.jpg', // Thay bằng URL ảnh thật
  // Thêm trạng thái boolean để dễ dàng quản lý
  isApproved: false,
  isPending: true,
};

// Component chính
export default function EventDetail() {
  // State để quản lý trạng thái sự kiện (duyệt/từ chối)
  const [event, setEvent] = useState(dummyEvent);

  // Tùy chỉnh URL ảnh để tránh lỗi
  const imageUrl = 'https://picsum.photos/800/500?random=1';

  return (
    <div className='mx-auto max-w-4xl rounded-xl bg-white p-4 shadow-lg sm:p-6'>
      {/* Header và Back Link */}
      <div className='mb-6 flex items-center justify-between border-b pb-4'>
        <a
          href='#'
          className='flex items-center text-sm font-medium text-blue-600 transition hover:text-blue-800'
        >
          <IoChevronBack className='mr-1 h-4 w-4' />
          Back to event
        </a>

        <div className='flex space-x-3 text-sm'>
          {/* Nút chỉnh sửa chỉ hiển thị nếu ĐÃ duyệt hoặc là người tạo */}
          <button className='flex items-center space-x-1 rounded-full bg-gray-100 px-3 py-1.5 text-gray-700 transition hover:bg-gray-200'>
            <IoPeople />
            <span>Danh sách tham gia</span>
          </button>
          <button className='flex items-center space-x-1 rounded-full bg-gray-100 px-3 py-1.5 text-gray-700 transition hover:bg-gray-200'>
            <IoChatbubbles />
            <span>Feedback list</span>
          </button>
        </div>
      </div>

      {/* Tiêu đề & Trạng thái */}
      <h1 className='mb-6 text-3xl font-extrabold text-gray-900'>
        {event.eventName}
      </h1>
      {/* Hình ảnh */}
      <div className='mb-2'>
        <h3 className='mb-2 text-xl font-bold text-gray-800'>Hình ảnh</h3>
        <div className='overflow-hidden rounded-xl border shadow-lg'>
          <img
            src={imageUrl}
            alt='Hình ảnh sự kiện'
            className='max-h-96 w-full object-cover'
          />
        </div>
      </div>

      <div className='mb-8 grid grid-cols-1 gap-4 text-sm md:grid-cols-3'>
        <div className='rounded-lg border bg-gray-50 p-3'>
          <p className='text-xs font-medium text-gray-500'>Tên CLB</p>
          <p className='text-lg font-semibold'>{event.clubName}</p>
        </div>
        <div className='rounded-lg border bg-gray-50 p-3'>
          <p className='text-xs font-medium text-gray-500'>Thời gian diễn ra</p>
          <p className='text-lg font-semibold'>
            {event.startTime} - {event.endTime}
          </p>
        </div>
      </div>

      <hr className='mb-8' />

      {/* Nội dung chi tiết */}
      <div className='space-y-8'>
        {/* Giới thiệu */}
        <div>
          <h3 className='mb-2 text-xl font-bold text-gray-800'>Giới thiệu</h3>
          <p className='whitespace-pre-line text-gray-700'>
            {event.description}
          </p>
        </div>

        {/* Nội dung (Có vẻ là nội dung chính, có thể hợp nhất với Giới thiệu) */}
        <div>
          <h3 className='mb-2 text-xl font-bold text-gray-800'>Nội dung</h3>
          <p className='whitespace-pre-line text-gray-700'>
            {event.description}
          </p>
        </div>

        {/* Lý do và mục tiêu */}
        <div>
          <h3 className='mb-2 text-xl font-bold text-gray-800'>
            Lý do và mục tiêu
          </h3>
          <p className='whitespace-pre-line text-gray-700'>{event.reason}</p>
        </div>

        {/* Kế hoạch hoạt động */}
        <div>
          <h3 className='mb-2 text-xl font-bold text-gray-800'>
            Kế hoạch hoạt động
          </h3>
          <p className='whitespace-pre-line text-gray-700'>{event.plan}</p>
        </div>
      </div>
    </div>
  );
}
