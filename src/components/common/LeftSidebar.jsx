import {
  IoAddCircleOutline,
  IoCalendarClearOutline,
  IoCheckboxOutline,
  IoEarthOutline,
  IoHelp,
  IoPeopleOutline,
  IoSettingsOutline,
} from 'react-icons/io5';

import LinkSidebar from './LinkSidebar';

export default function LandingSidebar() {
  //chia role
  return (
    <nav className='rounded-xl bg-white p-5'>
      <div className='flex justify-center'>
        <span className='bg-orange-500 bg-clip-text text-5xl font-bold text-transparent'>
          FCM
        </span>
      </div>
      <div className='mx-auto my-4 h-px w-50 bg-gray-400' />
      <div className='flex flex-col items-start justify-center py-2 pl-5 text-gray-500'>
        <LinkSidebar
          to='/explore'
          icon={<IoEarthOutline />}
          description='Explore'
        />
        <LinkSidebar
          to='/explore/clbpage'
          icon={<IoPeopleOutline />}
          description='Club'
        />
        <LinkSidebar
          to='#Event'
          icon={<IoCalendarClearOutline />}
          description='Calendar'
        />
        <LinkSidebar
          to='#Student'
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
        <LinkSidebar to='#Support' icon={<IoHelp />} description='Support' />
      </div>
    </nav>
  );
}
