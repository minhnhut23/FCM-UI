import { useState } from 'react';
import { HiOutlineUserGroup } from 'react-icons/hi2';
import {
  IoBarChartOutline,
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
import LinkSidebar from './LinkSidebar';

export default function LeftSidebar() {
  const { isAdmin, isStudent, isGuest } = useAuth();
  const navigate = useNavigate();
  const [isManagementOpen, setIsManagementOpen] = useState(false);

  const toggleManagement = () => {
    setIsManagementOpen(prev => !prev);
  };

  const handleGoHome = () => {
    navigate('/');
  };

  return (
    <nav className='space-y-4 p-4 text-gray-500'>
      {/* LOGO */}
      <div
        className='flex cursor-pointer justify-center py-2'
        onClick={handleGoHome}
      >
        <span className='text-5xl font-extrabold tracking-tight text-orange-600'>
          FCM
        </span>
      </div>

      {/* Divider */}
      <div className='h-px w-full bg-gray-300' />

      {/* MENU */}
      <div className='flex flex-col space-y-2'>
        {/* ================= ADMIN ================= */}
        {isAdmin && (
          <>
            {/* MANAGEMENT (LEVEL 1) */}
            <div
              onClick={toggleManagement}
              className='flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-gray-500 transition hover:bg-gray-100 hover:text-orange-600'
            >
              <div className='flex items-center gap-3'>
                <IoSettingsOutline className='text-xl' />
                <span className='text-sm font-semibold'>Management</span>
              </div>

              <IoCaretDownOutline
                className={`text-lg transition-transform duration-300 ${
                  isManagementOpen ? 'rotate-180 text-orange-600' : ''
                }`}
              />
            </div>

            {/* MANAGEMENT SUB-MENU (LEVEL 2) */}
            {isManagementOpen && (
              <div className='ml-6 flex flex-col space-y-1'>
                <LinkSidebar
                  to='/management/student'
                  icon={<IoPeopleOutline className='text-base' />}
                  description='Student'
                />
                <LinkSidebar
                  to='/management/club'
                  icon={<HiOutlineUserGroup className='text-base' />}
                  description='Club'
                />
                <LinkSidebar
                  to='/management/event'
                  icon={<IoCheckboxOutline className='text-base' />}
                  description='Event'
                />
              </div>
            )}

            {/* ADMIN OTHER LINKS */}
            <div className='space-y-1 pt-2'>
              <LinkSidebar
                to='/management/statistic'
                icon={<IoBarChartOutline />}
                description='Statistic'
              />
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
          </>
        )}

        {/* ================= STUDENT ================= */}
        {isStudent && (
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

        {/* ================= GUEST ================= */}
        {isGuest && (
          <div className='flex flex-col space-y-1 font-bold'>
            <LinkSidebar
              to='/explore'
              icon={<IoEarthOutline />}
              description='Explore'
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
