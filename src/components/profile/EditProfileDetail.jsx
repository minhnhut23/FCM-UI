import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { userService } from '../../services/userService';
import InputAvatar from '../gallery/InputAvatar';
import InputField from './InputField';

// Chuẩn hóa ngày thành dạng YYYY-MM-DD
const normalizeDate = d => {
  if (!d) return '';
  try {
    if (typeof d === 'string' && d.match(/^\d{4}-\d{2}-\d{2}$/)) return d;
    return new Date(d).toISOString().slice(0, 10);
  } catch {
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
const DEFAULT_PROFILE = {
  name: 'Guest User',
  code: 'N/A',
  email: 'guest@example.com',
  major: '',
  gender: 'other',
  birthday: '',
  nickname: '',
  introduction: '',
  avatarURL: '', // KHỞI TẠO BẰNG MẶC ĐỊNH
};
export default function EditProfileDetail({ initialProfileData }) {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);

  const [isSaving, setIsSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (initialProfileData) {
      // 1. Dữ liệu được truyền từ navigate (Preferred method if available)

      setProfile({
        ...initialProfileData,
        birthday: normalizeDate(initialProfileData.birthday),
        gender: mapGenderFromApi(initialProfileData.gender),
        avatarURL: initialProfileData.avatarURL || '',
      });
    } else {
      // 2. Không có dữ liệu (Người dùng F5) -> Giả lập Fetch dữ liệu
      console.log('Không có dữ liệu');
    }
  }, [initialProfileData]);
  // Update thông tin chung
  const handleChange = field => e => {
    setProfile(prev => ({ ...prev, [field]: e.target.value }));
  };

  const handleGenderChange = e => {
    setProfile(prev => ({ ...prev, gender: e.target.value }));
  };

  // Save profile
  const handleSave = async () => {
    if (!profile) return;
    setIsSaving(true);
    setStatusMessage(null);

    // 2. Chuẩn bị dữ liệu và Lưu Profile
    const dataToSave = {
      // Lấy các trường có thể chỉnh sửa
      nickname: profile.nickname || '',
      introduction: profile.introduction || '',
      major: profile.major || '',
      birthday: profile.birthday || '',
      // Chuyển đổi giới tính về định dạng API
      gender: mapGenderToApi(profile.gender) || '',
      // SỬ DỤNG URL đã được xử lý (cũ hoặc mới)
      // avatarURL: finalAvatarURL,
    };

    const form = new FormData();

    // form.append('nickname', dataToSave.nickname);
    // form.append('introduction', dataToSave.introduction);
    // form.append('major', dataToSave.major);
    // form.append('birthday', dataToSave.birthday);
    // form.append('gender', dataToSave.gender);
    // form.append('avatar', profile.avatarFile);
    Object.entries(dataToSave).forEach(([key, value]) => {
      if (value !== undefined) {
        form.append(key, value);
        console.log('Outgoing data  ', key, ' ==== ', value);
      }
    });

    if (profile.avatarFile) {
      form.append('avatar', profile.avatarFile);
    }

    try {
      const result = await userService.updateCurrentUser(form);

      // Cập nhật profile state với URL cuối cùng và xóa file tạm
      setProfile(prev => ({
        ...prev,
        avatarFile: undefined,
      }));

      // ... (phần hiển thị thông báo thành công)
      setIsSaving(false);
      setStatusMessage({
        type: 'success',
        text: `Profile updated successfully (${result.message})`,
      });
      navigate('/profile');
    } catch (err) {
      setIsSaving(false);
      setStatusMessage({
        type: 'error',
        text: `Error updating profile: ${err.message || 'Unknown error.'}`,
      });
      console.error('API Update Error:', err);
    }
  };

  // Click chọn avatar
  const handleClick = useCallback(ref => {
    ref.current.click();
  }, []);

  // Khi chọn ảnh avatar
  const handleAvatarSelect = e => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (profile.avatarURL.startsWith('blob:')) {
      URL.revokeObjectURL(profile.avatarURL);
    }

    const fileUrl = URL.createObjectURL(file);

    setProfile(prev => ({
      ...prev,
      avatarURL: fileUrl,
      avatarFile: file,
    }));

    setUploading(false);
  };

  return (
    <div className='mx-auto max-w-4xl'>
      <div className='mb-3 rounded-xl bg-white p-6'>
        {/* KHỐI TRÊN */}
        <div className='mb-6 flex flex-col items-center gap-6 pb-6 sm:flex-row sm:items-start'>
          {/* Avatar */}
          <div className='relative h-32 w-32 flex-shrink-0'>
            <InputAvatar
              label=''
              currentUrl={profile.avatarURL}
              inputRef={fileInputRef}
              onFileSelect={handleAvatarSelect}
              handleClick={handleClick}
              uploading={uploading}
            />
          </div>

          {/* Basic Info */}
          <div className='min-w-0 flex-1 text-center sm:text-left'>
            <div className='mb-1 flex flex-wrap items-center justify-center text-xl font-bold text-gray-900 sm:justify-start'>
              <span className='truncate'>{profile.name}</span>
              <span className='mx-2 hidden text-xl text-gray-500 sm:inline'>
                •
              </span>

              <input
                type='text'
                value={profile.nickname ?? ''}
                onChange={handleChange('nickname')}
                placeholder='Nickname'
                className='-m-1 w-full max-w-full border-gray-200 p-1 text-xl font-normal text-gray-600 transition hover:border-blue-500 focus:border-blue-500 focus:outline-none sm:w-auto'
              />
            </div>

            <div className='mt-1 text-sm text-gray-600'>{profile.code}</div>

            <textarea
              value={profile.introduction ? profile.introduction : ''}
              onChange={handleChange('introduction')}
              placeholder='Write a short introduction about yourself...'
              rows={2}
              className='mt-3 w-full resize-none rounded-md border border-gray-200 bg-gray-50 p-2 text-sm text-gray-700 transition hover:border-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500'
            />
          </div>
        </div>

        {/* FORM CHI TIẾT */}
        <div className='grid grid-cols-1 gap-x-12 gap-y-4 md:grid-cols-2'>
          {/* Email (readonly) */}
          <InputField
            label='Gmail'
            value={profile.email}
            readOnly={true}
            type='email'
          />

          {/* Major */}
          <InputField
            label='Major'
            value={profile.major}
            onChange={handleChange('major')}
            placeholder='Example: Information Technology'
            type='text'
          />

          {/* Birthday */}
          <InputField
            label='Date of Birth'
            value={profile.birthday}
            onChange={handleChange('birthday')}
            placeholder='YYYY-MM-DD'
            type='date'
          />

          {/* Gender */}
          <div className='col-span-1 flex flex-col'>
            <label className='mb-1 text-sm text-gray-700'>Giới Tính</label>
            <div className='flex h-full items-center space-x-6 pt-1'>
              {['male', 'female', 'other'].map(g => (
                <label
                  key={g}
                  className='inline-flex cursor-pointer items-center text-sm font-medium text-gray-700'
                >
                  <input
                    type='radio'
                    name='gender'
                    value={g}
                    checked={profile.gender === g}
                    onChange={handleGenderChange}
                    className='form-radio h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500'
                  />
                  <span className='ml-2'>
                    {g === 'male'
                      ? 'Male'
                      : g === 'female'
                        ? 'Female'
                        : 'Other'}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Save button */}
        <div className='col-span-1 mt-8 flex justify-end md:col-span-2'>
          <button
            onClick={handleSave}
            disabled={isSaving || uploading}
            className='min-w-[150px] rounded-lg bg-orange-600 px-5 py-3 font-semibold text-white shadow-lg shadow-blue-500/50 transition duration-300 hover:bg-orange-700 disabled:cursor-not-allowed disabled:bg-gray-400 disabled:shadow-none'
          >
            {isSaving ? 'Saving...' : uploading ? 'Loading...' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
}
