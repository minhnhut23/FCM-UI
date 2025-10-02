import ClubIntro from '../../components/explore/ClubIntro';
import ClubPost from '../../components/explore/ClubPost';

export default function ClubPage() {
  return (
    <div className='flex flex-col'>
      {/* Content chính */}
      <div className='flex-1 overflow-y-auto'>
        <ClubIntro />
        <ClubPost />
        <ClubPost />
      </div>
    </div>
  );
}
