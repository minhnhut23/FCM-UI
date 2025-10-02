import { useEffect, useState } from 'react';
import { FaArrowLeft } from 'react-icons/fa'; // Cài đặt react-icons nếu chưa có: npm install react-icons

// Dữ liệu mẫu (sẽ được fetch từ API trong thực tế)
const mockClubData = {
  id: 'clb123',
  avatarUrl: 'https://i.imgur.com/rM7sYjJ.jpeg',
  name: 'CLB Về Nhà',
  leader: 'Nguyễn Văn Ngũ',
  code: 'CE696969',
  status: 'pending', // 'pending', 'approved', 'rejected'
  fields: ['kỹ thuật cao', 'hoạt động nghiên cứu về cách đi bộ về nhà'], // Cập nhật để khớp với ảnh
  description:
    'Đây là câu lạc bộ được tạo ra với mục đích giúp sinh viên trở về nhà!!! (Tiêu chí chính: No Deadline)',
  objectives: ['Liliuliu...'],
  mission:
    'Giúp sinh viên về nhà và giải tỏa căng thẳng sau nhiều giờ học tập và làm việc tại trường.',
  rules: 'CẤM ở trên trường sau giờ học!',
  activities: 'Đi về trước và sau giờ học.',
  members: ['Nguyễn Văn A', 'Nguyễn Văn B', 'Nguyễn Văn C', 'Nguyễn Văn A'],
};

export default function AcceptClub() {
  const [club, setClub] = useState(null); // State để lưu trữ dữ liệu CLB

  useEffect(() => {
    // Trong thực tế: Fetch dữ liệu CLB từ API dựa trên ID
    // Ví dụ: const response = await fetch(`/api/clubs/${clubId}`);
    // const data = await response.json();
    // setClub(data);

    // Hiện tại: Sử dụng dữ liệu mẫu
    setClub(mockClubData);
  }, []); // [] đảm bảo chỉ chạy một lần khi component mount

  // Hàm xử lý khi nhấn nút "Duyệt"
  const handleApprove = () => {
    if (club) {
      console.log(`CLB ${club.name} đã được duyệt.`);
      setClub(prevClub => ({ ...prevClub, status: 'approved' }));
      // Thực tế: Gửi request API để cập nhật trạng thái CLB
    }
  };

  // Hàm xử lý khi nhấn nút "Từ chối"
  const handleReject = () => {
    if (club) {
      console.log(`CLB ${club.name} đã bị từ chối.`);
      setClub(prevClub => ({ ...prevClub, status: 'rejected' }));
      // Thực tế: Gửi request API để cập nhật trạng thái CLB
    }
  };

  if (!club) {
    return (
      <div className='p-6 text-center text-lg'>Đang tải thông tin CLB...</div>
    );
  }

  return (
    <div className='min-h-screen bg-gray-100 p-6'>
      <div className='mx-auto max-w-4xl rounded-lg bg-white p-8 shadow-xl'>
        {/* Header: Back button */}
        <div className='mb-6 flex items-center'>
          <a
            href='#'
            className='flex items-center text-blue-600 transition duration-200 hover:text-blue-800'
          >
            <FaArrowLeft className='mr-2' /> Back to CLB
          </a>
        </div>

        {/* Club Info Header */}
        <div className='mb-6 flex items-center justify-between border-b pb-6'>
          <div className='flex items-center'>
            <img
              src={club.avatarUrl}
              alt='Club Avatar'
              className='mr-6 h-24 w-24 rounded-full border-4 border-gray-200 object-cover shadow-md'
            />
            <div>
              <h1 className='text-3xl font-extrabold text-gray-900'>
                {club.name}
              </h1>
              <p className='mt-1 text-lg text-gray-600'>
                {club.leader} •{' '}
                <span className='font-mono text-sm'>{club.code}</span>
              </p>
            </div>
          </div>
          <div className='flex space-x-3'>
            {/* Conditional rendering for buttons based on status */}
            {club.status === 'pending' && (
              <>
                <button
                  onClick={handleApprove}
                  className='transform rounded-lg bg-green-600 px-6 py-3 font-semibold text-white shadow-md transition duration-300 hover:scale-105 hover:bg-green-700'
                >
                  Duyệt
                </button>
                <button
                  onClick={handleReject}
                  className='transform rounded-lg bg-red-600 px-6 py-3 font-semibold text-white shadow-md transition duration-300 hover:scale-105 hover:bg-red-700'
                >
                  Từ chối
                </button>
              </>
            )}
            {club.status === 'approved' && (
              <span className='rounded-lg bg-green-100 px-6 py-3 font-semibold text-green-700'>
                Đã Duyệt
              </span>
            )}
            {club.status === 'rejected' && (
              <span className='rounded-lg bg-red-100 px-6 py-3 font-semibold text-red-700'>
                Đã Từ chối
              </span>
            )}
          </div>
        </div>

        {/* Club Details Sections */}
        <div className='grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2'>
          <Section title='Lĩnh vực hoạt động'>
            <p className='text-gray-700'>{club.fields.join(', ')}</p>
          </Section>

          <Section title='Giới thiệu'>
            <p className='text-gray-700'>{club.description}</p>
          </Section>

          <Section title='Mục đích'>
            {/* Dùng ul/li nếu mục đích là mảng */}
            {club.objectives && club.objectives.length > 0 ? (
              <ul className='list-inside list-disc text-gray-700'>
                {club.objectives.map((obj, index) => (
                  <li key={index}>{obj}</li>
                ))}
              </ul>
            ) : (
              <p className='text-gray-500 italic'>Chưa có mục đích cụ thể.</p>
            )}
          </Section>

          <Section title='Định hướng'>
            <p className='text-gray-700'>{club.mission}</p>
          </Section>

          <Section title='Nội quy'>
            <p className='text-gray-700'>{club.rules}</p>
          </Section>

          <Section title='Kế hoạch hoạt động'>
            <p className='text-gray-700'>{club.activities}</p>
          </Section>
        </div>

        {/* Members Section (Full width) */}
        <div className='mt-8 border-t pt-6'>
          <Section title='Thành viên'>
            <div className='flex flex-wrap gap-2 text-gray-700'>
              {club.members.map((member, index) => (
                <span
                  key={index}
                  className='rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700'
                >
                  {member}
                </span>
              ))}
            </div>
          </Section>
        </div>
      </div>
    </div>
  );
}

// Component con để render mỗi phần thông tin
const Section = ({ title, children }) => (
  <div>
    <h3 className='mb-3 inline-block border-b-2 border-blue-500 pb-1 text-xl font-bold text-gray-800'>
      {title}
    </h3>
    <div className='text-base leading-relaxed'>{children}</div>
  </div>
);
