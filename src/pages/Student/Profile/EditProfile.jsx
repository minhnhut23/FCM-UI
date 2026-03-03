import { useCallback, useEffect, useState } from 'react';
import EditProfileDetail from '../../../components/profile/EditProfileDetail';
import { userService } from '../../../services/userService';

export default function EditProfile() {
  const [profileData, setProfileData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0); // Dùng để ép render lại

  const fetchProfile = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await userService.getCurrentUser();
      setProfileData(data);
    } catch (err) {
      console.error('Fail when loading Profile:', err);
      setError('Can not load profile.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  // Hàm này sẽ được gọi sau khi lưu thành công ở component con
  const handleUpdateSuccess = () => {
    setRefreshKey(prev => prev + 1); // Thay đổi key để Component con nhận data mới
    fetchProfile(); // Tải lại dữ liệu mới nhất từ API
  };

  if (isLoading)
    return <div className='p-5 text-center'>Loading Profile...</div>;
  if (error || !profileData)
    return <div className='p-5 text-center text-red-500'>Error: {error}</div>;

  return (
    <EditProfileDetail
      key={refreshKey} // Quan trọng: reset component khi key đổi
      initialProfileData={profileData}
      onUpdateSuccess={handleUpdateSuccess}
    />
  );
}
