import { useState } from 'react';
import { HiOutlineUserGroup } from 'react-icons/hi2';
import {
  IoCaretDownOutline,
  IoCheckboxOutline,
  IoDocumentTextOutline,
  IoEarthOutline,
  IoPeopleOutline,
  IoSettingsOutline,
  IoWarningOutline,
} from 'react-icons/io5';
import { useNavigate } from 'react-router';
import { useAuth } from '../../../hooks/useAuth';
import LinkSidebar from './LinkSidebar'; // Component con LinkSidebar

export default function LeftSidebar() {
  const { userRole } = useAuth();
  const navigate = useNavigate();
  // State để kiểm soát việc mở/đóng menu Management
  const [isManagementOpen, setIsManagementOpen] = useState(false);

  // chia role
  const isRole = roleToCheck => userRole === roleToCheck;
  const isAdmin = isRole('admin');
  const isStudent = isRole('student');
  const isGuest = !userRole || isRole('guest');

  const toggleManagement = () => {
    setIsManagementOpen(!isManagementOpen);
  };
  const handleGoHome = () => {
    navigate('/');
  };

  return (
    // THAY ĐỔI: p-4 để phù hợp với container cha đã có padding và sử dụng space-y-4
    <nav className='space-y-4 py-4 text-gray-500'>
      {/* LOGO */}
      <div
        className='flex cursor-pointer justify-center py-2'
        onClick={handleGoHome}
      >
        {/* Màu Cam Rực rỡ cho logo */}
        <span className='text-5xl font-extrabold tracking-tight text-orange-600'>
          FCM
        </span>
      </div>

      {/* Đường phân cách - Dùng màu xám 300 nhẹ nhàng, chiếm toàn bộ chiều rộng */}
      <div className='mx-auto h-px w-full bg-gray-300' />

      {/* Khối Links Chính */}
      <div className='flex flex-col space-y-1'>
        {isAdmin && (
          <>
            {/* MANAGEMENT SECTION (Là một link chính) */}
            <div
              onClick={toggleManagement}
              // Hover: Nền xám 100, Text: Cam (để thu hút)
              className='flex cursor-pointer items-center justify-between rounded-lg px-2 py-2 text-gray-400 transition duration-150 hover:bg-gray-100 hover:text-orange-600'
            >
              <div className='flex items-center gap-3'>
                {/* Icon sẽ kế thừa hover:text-orange-600 */}
                <IoSettingsOutline className='text-xl' />
                <span className='text-base font-semibold'>Management</span>
              </div>
              <IoCaretDownOutline
                className={`transform transition-transform duration-300 ${isManagementOpen ? 'rotate-180 text-orange-600' : 'rotate-0 text-gray-400'}`}
              />
            </div>

            {/* Sub-menu Management */}
            {isManagementOpen && (
              // Thụt lề và sử dụng viền dọc mỏng màu cam
              <div className='flex w-full flex-col space-y-1 border-l-2 border-orange-500 pl-4 text-sm'>
                <LinkSidebar
                  to='/management/student'
                  icon={<IoPeopleOutline />}
                  description='Student'
                />
                <LinkSidebar
                  to='/management/club'
                  icon={<HiOutlineUserGroup />}
                  description='Club'
                />
                <LinkSidebar
                  to='/management/event'
                  icon={<IoCheckboxOutline />}
                  description='Event'
                />
              </div>
            )}

            {/* Các links còn lại của Admin */}
            <div className='space-y-1'>
              {/* REPORT BUTTON */}
              <div
                onClick={() => navigate('/event')}
                className='flex cursor-pointer items-center justify-between rounded-lg px-2 py-2 text-gray-400 transition duration-150 hover:bg-gray-100 hover:text-orange-600'
              >
                <div className='flex items-center gap-3'>
                  <IoWarningOutline className='text-xl' />
                  <span className='text-base font-semibold'>Report</span>
                </div>
              </div>

              {/* APPLICATION BUTTON */}
              <div
                onClick={() => navigate('/event')}
                className='flex cursor-pointer items-center justify-between rounded-lg px-2 py-2 text-gray-400 transition duration-150 hover:bg-gray-100 hover:text-orange-600'
              >
                <div className='flex items-center gap-3'>
                  <IoDocumentTextOutline className='text-xl' />
                  <span className='text-base font-semibold'>Application</span>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Links chung cho Student & Guest */}
        {(isStudent || isGuest) && (
          <div className='flex flex-col space-y-1 font-bold'>
            <LinkSidebar
              to='/explore'
              icon={<IoEarthOutline />}
              description='Explore'
            />
            <LinkSidebar
              to='/stdclb'
              icon={<IoPeopleOutline />}
              description='Club'
            />
            <LinkSidebar
              to='/event'
              icon={<IoCheckboxOutline />}
              description='Event'
            />
          </div>
        )}
      </div>
    </nav>
  );
}
