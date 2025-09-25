import { IoSearchOutline } from 'react-icons/io5';
import LoginButton from '../auth/LoginButton';

export default function LandingNavbar() {
  return (
    <nav className='flex py-3'>
      <div className='relative w-2/3 px-6'>
        <button
          type='button'
          className='tap:scale-95 absolute inset-y-0 right-2 flex items-center pr-10 hover:scale-105 hover:text-blue-600'
        >
          <IoSearchOutline className='h-5 w-5' />
        </button>
        <input
          type='text'
          name='search'
          placeholder='Search for clubs, events, or users...'
          className='w-full rounded-full border border-gray-300 bg-white py-3 pr-10 pl-4 focus:ring-2 focus:ring-blue-500 focus:outline-none'
        />
      </div>
      {/* Avatar after logged in
      <div className="w-1/3 flex justify-end pr-4">
        <button className="hover:text-blue-300 transition-colors duration-300 pr-4 hover:scale-105 tap:scale-95">
          <IoNotificationsOutline className="w-7 h-7" />
        </button>
        <div className="px-4">
          <img
            src="https://i.pravatar.cc/100?img=5"
            alt="Avatar"
            className="w-12 h-12 rounded-full border border-black"
          />
        </div>
      </div> */}
      <div className='flex w-1/3 justify-center pr-4'>
        <LoginButton className='w-sm hover:cursor-pointer' />
      </div>
    </nav>
  );
}
