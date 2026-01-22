import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import LandingList from '../../../components/profile/LandingList';
import Profile from '../../../components/profile/Profile';
import { userService } from '../../../services/userService';

export default function ProfileStd() {
  const { id } = useParams();
  const [profileData, setProfileData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  // Hàm Fetch API Profile
  const fetchProfile = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      let data;
      // KIỂM TRA: Nếu có ID trên URL thì gọi API lấy user đó,
      // nếu không có (trang cá nhân của mình) thì lấy user hiện tại.
      if (id) {
        data = await userService.getUserById(id);
      } else {
        data = await userService.getCurrentUser();
      }
      setProfileData(data);
    } catch (err) {
      console.error('Lỗi khi tải Profile:', err);
      // Hiển thị lỗi từ backend nếu không tìm thấy User
      const serverMsg =
        err.response?.data?.error || err.response?.data?.message;
      setError(serverMsg || 'Không thể tải thông tin profile.');
    } finally {
      setIsLoading(false);
    }
  }, [id]);
  useEffect(() => {
    fetchProfile();
  }, [id, fetchProfile]); // Chỉ chạy một lần khi component mount
  // Hiển thị trạng thái tải hoặc lỗi

  if (isLoading) {
    return <div className='p-5 text-center'>Loading Profile...</div>;
  }

  if (error) {
    return <div className='p-5 text-center text-red-500'>Lỗi: {error}</div>;
  } // Kiểm tra dữ liệu an toàn trước khi destructure
  if (!profileData) {
    return <div className='p-5 text-center'>No data in profile.</div>;
  }

  const handleEditClick = () => {
    navigate('/profile/edit', {
      state: { initialProfile: profileData },
    });
  };

  const { avatarURL, name, nickname, code, email, introduction } = profileData;
  return (
    <div className=''>
      <Profile
        avatarURL={avatarURL}
        name={name}
        nickname={nickname}
        code={code}
        email={email}
        introduction={introduction}
        isOwnProfile={!id}
        onEditClick={!id ? handleEditClick : null}
      ></Profile>

      <LandingList />
    </div>
  );
}
