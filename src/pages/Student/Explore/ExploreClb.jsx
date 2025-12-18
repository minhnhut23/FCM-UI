import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
<<<<<<< HEAD
import ClubIntro from '../../../components/common/Club/ClubDetail.jsx';
=======
import ClubIntro from '../../../components/common/ClubIntro';
>>>>>>> 1268676814dfd0bc95b2d47d681ec3e1edc2a5fa
import ClubPost from '../../../components/explore/ClubPost';
import { clubService } from '../../../services/clubService';

export default function ExploreClb() {
  const { id } = useParams();
  const [club, setClub] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClub = async () => {
      try {
        const data = await clubService.fetchClubDetails(id);
        setClub(data);
      } catch (err) {
        console.error('Error fetching club detail:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchClub();
  }, [id]);
  if (loading) return <p className='p-4 text-center'>Loading club...</p>;
  return (
    <div className='flex flex-col'>
      {/* Content chính */}
      <div className='flex-1 overflow-y-auto'>
        <ClubIntro club={club} />
        <ClubPost />
        {/* <ClubPost clubId={club.id} /> */}
      </div>
    </div>
  );
}
