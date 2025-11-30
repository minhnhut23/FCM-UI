import { useEffect, useState } from 'react';
import EditProfileDetail from '../../../components/profile/EditProfileDetail';
import { userService } from '../../../services/userService';

export default function EditProfile() {
  const [profileData, setProfileData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  // Hàm Fetch API Profile
  const fetchProfile = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await userService.getCurrentUser();
      setProfileData(data);
      console.log(data);
    } catch (err) {
      console.error('Lỗi khi tải Profile:', err);
      setError('Không thể tải thông tin profile.');
      setProfileData(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []); // Chỉ chạy một lần khi component mount
  // Hiển thị trạng thái tải hoặc lỗi

  if (isLoading) {
    return <div className='p-5 text-center'>Đang tải Profile...</div>;
  }

  if (error) {
    return <div className='p-5 text-center text-red-500'>Lỗi: {error}</div>;
  } // Kiểm tra dữ liệu an toàn trước khi destructure
  if (!profileData) {
    return (
      <div className='p-5 text-center'>Không tìm thấy dữ liệu profile.</div>
    );
  }

  return (
    <EditProfileDetail initialProfileData={profileData}></EditProfileDetail>
  );
}
