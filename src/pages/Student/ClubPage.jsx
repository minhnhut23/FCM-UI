import ClubIntro from '../../components/explore/ClubIntro';
import ClubPost from '../../components/explore/ClubPost';

export default function ClubPage() {
  return (
    <div className='flex flex-col'>
      {/* Content chính */}
      <div className='mb-3 flex-1 overflow-y-auto'>
        <ClubIntro />
      </div>
      <div className='flex-1'>
        <ClubPost />
      </div>
      <div className='flex-1'>
        <ClubPost />
        {/* GOM THÀNH INFINITE SCROLL */}
      </div>
    </div>
  );
}
