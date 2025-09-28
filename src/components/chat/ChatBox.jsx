import { GoSearch } from 'react-icons/go';

import { useState } from 'react';
import RadioProvider from '../contexts/RadioProvider';
import Message from './Message';
import Radio from './Radio';

export default function ChatBox() {
  const [chat, setChat] = useState('');
  return (
    <div className='b-white rounded-xl p-4 shadow-lg'>
      <div className='flex justify-center p-4 text-3xl font-bold'>Chat</div>
      <div>
        <div className='relative'>
          <button
            type='button'
            className='tap:scale-95 absolute inset-y-0 right-2 flex items-center p-5 hover:scale-105 hover:text-blue-600'
          >
            <GoSearch className='h-5 w-5' />
          </button>
          <input
            type='text'
            name='search'
            placeholder='Search...'
            className='w-full rounded-full border border-gray-300 py-2 pr-10 pl-4 focus:ring-2 focus:ring-blue-500 focus:outline-none'
          />
        </div>
        <div className='mt-4 flex items-center justify-between'>
          <RadioProvider value={chat} onChange={e => setChat(e.target.value)}>
            <div className='flex flex-row justify-center gap-4'>
              <Radio value='All chats'>
                <Plan title='All Chats' />
              </Radio>
              <Radio value='Group'>
                <Plan title='Group' />
              </Radio>
            </div>
          </RadioProvider>
        </div>

        <Message
          avatar='https://i.pravatar.cc/100?img=5'
          message='Đoạn chat mới nhất'
          name='Người dùng chat'
        />
        <Message
          avatar='https://i.pravatar.cc/100?img=5'
          message='Đoạn chat mới nhất'
          name='Người dùng chat'
        />
        <Message
          avatar='https://i.pravatar.cc/100?img=5'
          message='Đoạn chat mới nhất'
          name='Người dùng chat'
        />
        <Message
          avatar='https://i.pravatar.cc/100?img=5'
          message='Đoạn chat mới nhất'
          name='Người dùng chat'
        />
      </div>
    </div>
  );
}

function Plan({ title }) {
  return (
    <div className='flex items-center gap-4'>
      <div>
        <h3 className='text-lg font-semibold'>{title}</h3>
      </div>
    </div>
  );
}
