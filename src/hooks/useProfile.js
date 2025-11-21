import { useEffect, useState } from 'react';
import { userService } from '../services/userService';

export const useProfile = initialProfileData => {
  const DEFAULT_AVATAR =
    'https://placehold.co/128x128/9CA3AF/ffffff?text=AVATAR';
  const DEFAULT_PROFILE = {
    name: 'Guest User',
    code: 'N/A',
    email: 'guest@example.com',
    major: '',
    gender: 'other',
    birthday: '',
    nickname: '',
    introduction: '',
    avatarURL: DEFAULT_AVATAR, // KHỞI TẠO BẰNG MẶC ĐỊNH
    avatarFile: null,
  };
  // 1. Khởi tạo state an toàn với DEFAULT_PROFILE
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  // 2. Quản lý trạng thái loading
  const [isLoading, setIsLoading] = useState(
    initialProfileData === undefined || initialProfileData === null
  );
  const [error, setError] = useState(null);

  // Chuẩn hóa ngày thành dạng YYYY-MM-DD
  const normalizeDate = d => {
    if (!d) return '';
    try {
      if (typeof d === 'string' && d.match(/^\d{4}-\d{2}-\d{2}$/)) return d;
      return new Date(d).toISOString().slice(0, 10);
    } catch (error) {
      return '';
    }
  };
  // Hàm chuyển đổi giới tính từ API (MALE) sang UI (male)
  const mapGenderFromApi = apiGender => {
    if (apiGender) {
      return apiGender.toLowerCase();
    }
    return 'other';
  };

  // Hàm chuyển đổi giới tính từ UI (male) sang API (MALE)
  const mapGenderToApi = uiGender => {
    if (uiGender) {
      return uiGender.toUpperCase();
    }
    return 'OTHER';
  };
  // 2. HÀM ÁNH XẠ: LỚP BẢO VỆ CHUẨN HÓA DỮ LIỆU
  const mapDataToState = data => {
    // Gộp dữ liệu mới vào cấu trúc mặc định an toàn
    const mergedData = {
      ...DEFAULT_PROFILE,
      ...data,
      nickname: data.nickname || '',
      introduction: data.introduction || '',
      major: data.major || '',
    };

    return {
      ...mergedData,
      birthday: normalizeDate(mergedData.birthday),
      gender: mapGenderFromApi(mergedData.gender),

      // ** LOGIC BẢO ĐẢM AVATAR MẶC ĐỊNH **
      // Nếu API trả về null, undefined, hoặc chuỗi rỗng thì dùng DEFAULT_AVATAR
      avatarURL: mergedData.avatarURL ? mergedData.avatarURL : DEFAULT_AVATAR,
    };
  };

  useEffect(() => {
    let isMounted = true;

    if (initialProfileData) {
      setProfile(mapDataToState(initialProfileData)); // Dùng hàm chuẩn hóa
      setIsLoading(false);
      return;
    }

    if (initialProfileData === undefined || initialProfileData === null) {
      const fetchData = async () => {
        setIsLoading(true);
        setError(null);
        try {
          const data = await userService.fetchCurrentUser();
          if (isMounted) {
            setProfile(mapDataToState(data)); // Dùng hàm chuẩn hóa
          }
        } catch (err) {
          if (isMounted) {
            console.error('Lỗi khi tải dữ liệu profile:', err);
            setError(
              'Không thể tải dữ liệu profile lần đầu. Vui lòng kiểm tra kết nối.'
            );
          }
        } finally {
          if (isMounted) {
            setIsLoading(false);
          }
        }
      };
      fetchData();
    }

    return () => {
      isMounted = false;
    };
  }, [initialProfileData]);

  return { profile, setProfile, isLoading, error };
};
