import { useState } from 'react';
import { HiOutlineUserGroup } from 'react-icons/hi2';
import {
  IoAddCircleOutline,
  IoCheckboxOutline,
  IoDocumentTextOutline,
  IoEarthOutline,
  IoHelp,
  IoPeopleOutline,
  IoSettingsOutline,
  IoWarningOutline,
} from 'react-icons/io5';
import { useNavigate } from 'react-router';
import { useAuth } from '../../../hooks/useAuth';
import LinkSidebar from './LinkSidebar';

export default function LandingSidebar() {
  const { userRole } = useAuth();
  const navigate = useNavigate();
  // State để kiểm soát việc mở/đóng menu Management
  const [isManagementOpen, setIsManagementOpen] = useState(false);
  //chia role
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
    <nav className='p-5'>
      <div
        className='flex cursor-pointer justify-center' // Thêm cursor-pointer để người dùng biết có thể click
        onClick={handleGoHome} // <--- GỌI HÀM CHUYỂN HƯỚNG
      >
        <span className='bg-orange-500 bg-clip-text text-5xl font-bold text-transparent'>
          FCM
        </span>
      </div>
      <div className='mx-auto my-4 h-px w-50 bg-gray-400' />
      {isAdmin && (
        <>
          <div
            onClick={toggleManagement}
            className='flex flex-col items-start justify-center py-2 pl-5 text-gray-500'
          >
            <div className='flex cursor-pointer items-center gap-2 py-2 pb-4'>
              <IoSettingsOutline className='' />
              <span className='font-medium'>Management</span>
            </div>
            {isManagementOpen && (
              <div className='flex w-full flex-col pl-6'>
                {' '}
                {/* Thêm padding để tạo thụt lề */}
                <LinkSidebar
                  to='/management/student'
                  icon={<IoPeopleOutline />}
                  description='Student '
                />
                <LinkSidebar
                  to='/management/club'
                  icon={<HiOutlineUserGroup />}
                  description='Club '
                />
                <LinkSidebar
                  to='/management/event'
                  icon={<IoCheckboxOutline />}
                  description='Event '
                />
              </div>
            )}
            <div className='font-medium'>
              <LinkSidebar
                to='/event'
                icon={<IoWarningOutline />}
                description='Report'
              />
              <LinkSidebar
                to='/event'
                icon={<IoDocumentTextOutline />}
                description='Application'
              />
            </div>
          </div>
        </>
      )}
      {(isStudent || isGuest) && (
        <>
          <div className='flex flex-col items-start justify-center py-2 pl-5 text-gray-500'>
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
          <div className='mx-auto my-4 h-px w-50 bg-gray-400' />
          <div className='flex flex-col items-start justify-center py-2 pl-5 text-gray-500'>
            <LinkSidebar
              to='#More'
              icon={<IoAddCircleOutline />}
              description='More'
            />
            <LinkSidebar
              to='#Setting'
              icon={<IoSettingsOutline />}
              description='Setting'
            />
            <LinkSidebar
              to='#Support'
              icon={<IoHelp />}
              description='Support'
            />
          </div>
        </>
      )}
    </nav>
  );
}
