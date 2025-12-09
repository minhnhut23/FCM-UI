import { useMemo, useState } from 'react';
import { IoChevronBack, IoSearchOutline } from 'react-icons/io5';

// Dữ liệu giả định về một thành viên
const createFakeMember = (id, name, isPresent = false) => ({
  id: id,
  name: name,
  code: 'CE' + String(id).padStart(6, '0'),
  avatar: `https://i.pravatar.cc/100?img=${id}`,
  isPresent: isPresent, // Trạng thái điểm danh: true (Có mặt) / false (Vắng)
});

// Danh sách giả định
const ALL_MEMBERS = [
  createFakeMember(1, 'Trần Văn A', true),
  createFakeMember(2, 'Lê Thị B', true),
  createFakeMember(3, 'Phạm Duy C', false),
  createFakeMember(4, 'Võ Minh D', false),
  createFakeMember(5, 'Nguyễn Thanh E', true),
  createFakeMember(6, 'Hoàng Phúc F', true),
  createFakeMember(7, 'Đào Văn G', false),
  createFakeMember(8, 'Bùi Thị H', true),
  // Thêm các thành viên khác
  ...Array.from({ length: 15 }, (_, i) =>
    createFakeMember(i + 9, `Thành viên ${i + 9}`, i % 3 === 0)
  ),
];

export default function CheckAttend() {
  // State chứa trạng thái điểm danh hiện tại của TẤT CẢ thành viên
  const [attendance, setAttendance] = useState(() =>
    ALL_MEMBERS.reduce((acc, member) => {
      acc[member.id] = member.isPresent;
      return acc;
    }, {})
  );
  const [searchKeyword, setSearchKeyword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Logic lọc thành viên theo từ khóa tìm kiếm
  const filteredMembers = useMemo(() => {
    if (!searchKeyword) {
      return ALL_MEMBERS;
    }
    const lowercasedKeyword = searchKeyword.toLowerCase();
    return ALL_MEMBERS.filter(
      member =>
        member.name.toLowerCase().includes(lowercasedKeyword) ||
        member.code.toLowerCase().includes(lowercasedKeyword)
    );
  }, [searchKeyword]);

  // Xử lý thay đổi trạng thái điểm danh
  const handleToggleAttendance = memberId => {
    setAttendance(prev => ({
      ...prev,
      [memberId]: !prev[memberId],
    }));
  };

  // Xử lý Lưu (Giả lập API call)
  const handleSave = async () => {
    setIsLoading(true);
    // Ở đây bạn sẽ gọi API để cập nhật trạng thái điểm danh
    const membersToSave = ALL_MEMBERS.map(member => ({
      id: member.id,
      isPresent: attendance[member.id],
    }));

    console.log('Saving attendance:', membersToSave);

    // Giả lập độ trễ API
    await new Promise(resolve => setTimeout(resolve, 1000));

    setIsLoading(false);
    alert('Điểm danh đã được lưu thành công!');
    // onBack(); // Có thể quay lại trang trước sau khi lưu
  };

  return (
    <div className='bg-white p-4'>
      {/* Header */}
      <div className='mb-4 pb-3'>
        <button className='mb-2 flex items-center text-sm text-blue-600 hover:text-blue-800'>
          <IoChevronBack className='mr-1' /> Quay lại sự kiện
        </button>
        <h1 className='text-xl font-bold'>Điểm danh thành viên</h1>
      </div>

      {/* Search Bar */}
      <div className='relative mb-6'>
        <IoSearchOutline className='absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 transform text-gray-400' />
        <input
          type='text'
          placeholder='Tìm kiếm...'
          value={searchKeyword}
          onChange={e => setSearchKeyword(e.target.value)}
          className='w-full rounded-full border border-gray-300 py-3 pr-4 pl-12 focus:ring-2 focus:ring-blue-500 focus:outline-none'
        />
      </div>

      {/* Member List */}
      <div className='mb-20 space-y-4'>
        {filteredMembers.length === 0 ? (
          <p className='text-center text-gray-500'>
            Không tìm thấy thành viên nào.
          </p>
        ) : (
          filteredMembers.map(member => {
            const isPresent = attendance[member.id];
            return (
              <div
                key={member.id}
                className='flex cursor-pointer items-center justify-between rounded-lg p-2 hover:bg-gray-50'
                onClick={() => handleToggleAttendance(member.id)} // Cho phép click vào cả hàng
              >
                {/* Avatar và Info */}
                <div className='flex items-center gap-3'>
                  <img
                    src={member.avatar}
                    alt='Avatar'
                    className='h-12 w-12 rounded-full border border-gray-200'
                  />
                  <div className='flex flex-col'>
                    <p className='text-base font-semibold'>{member.name}</p>
                    <span className='text-xs text-gray-500'>{member.code}</span>
                  </div>
                </div>

                {/* Trạng thái điểm danh và Radio Button */}
                <div className='flex items-center gap-3'>
                  <span
                    className={`text-sm font-medium ${isPresent ? 'text-green-600' : 'text-red-600'}`}
                  >
                    {isPresent ? 'Có mặt' : 'Vắng'}
                  </span>
                  <div
                    className='h-5 w-5 cursor-pointer rounded-full border-2'
                    style={{
                      borderColor: isPresent
                        ? 'rgb(37 99 235)'
                        : 'rgb(156 163 175)', // blue-600 vs gray-400
                      backgroundColor: isPresent ? 'rgb(37 99 235)' : 'white',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    {isPresent && (
                      <div className='h-2 w-2 rounded-full bg-white' />
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Save Button (Fixed at the bottom right) */}
      <div className='fixed right-0 bottom-0 p-4'>
        <button
          onClick={handleSave}
          disabled={isLoading}
          className={`rounded-xl px-8 py-3 font-semibold text-white shadow-lg transition-all ${isLoading ? 'cursor-not-allowed bg-blue-300' : 'bg-blue-600 hover:bg-blue-700'}`}
        >
          {isLoading ? 'Đang lưu...' : 'Lưu'}
        </button>
      </div>
    </div>
  );
}

// Example usage:
// <CheckAttend clubName="CLB Code" eventName="Buổi Workshop React" onBack={() => console.log('Back')} />
