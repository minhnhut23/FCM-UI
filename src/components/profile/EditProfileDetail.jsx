import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../../hooks/useAuth';
import { userService } from '../../services/userService';
import InputAvatar from '../gallery/InputAvatar';
import InputField from './InputField';

// Normalize date to YYYY-MM-DD format
const normalizeDate = d => {
  if (!d) return '';
  try {
    if (typeof d === 'string' && d.match(/^\d{4}-\d{2}-\d{2}$/)) return d;
    return new Date(d).toISOString().slice(0, 10);
  } catch {
    return '';
  }
};

const mapGenderFromApi = apiGender => {
  if (apiGender) return apiGender.toLowerCase();
  return 'other';
};

const mapGenderToApi = uiGender => {
  if (uiGender) return uiGender.toUpperCase();
  return 'OTHER';
};

const DEFAULT_PROFILE = {
  name: '',
  code: '',
  email: '',
  major: '',
  gender: 'other',
  birthday: '',
  nickname: '',
  introduction: '',
  avatarURL: '',
};

export default function EditProfileDetail({
  initialProfileData,
  onUpdateSuccess,
}) {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const { isAdmin, isStudent } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();
  const { refetchUser } = useAuth();
  useEffect(() => {
    if (initialProfileData) {
      setProfile({
        ...initialProfileData,
        birthday: normalizeDate(initialProfileData.birthday),
        gender: mapGenderFromApi(initialProfileData.gender),
        avatarURL: initialProfileData.avatarURL || '',
      });
    }
  }, [initialProfileData]);

  const handleChange = field => e => {
    setProfile(prev => ({ ...prev, [field]: e.target.value }));
  };

  const handleGenderChange = e => {
    // Only allow change if NOT a student (Admins only)
    if (isStudent && !isAdmin) return;
    setProfile(prev => ({ ...prev, gender: e.target.value }));
  };

  const handleSave = async () => {
    if (!profile) return;
    setIsSaving(true);
    setStatusMessage(null);

    const form = new FormData();

    // 1. Fields both Student and Admin can edit
    form.append('nickname', profile.nickname || '');
    form.append('introduction', profile.introduction || '');

    // 2. Fields ONLY Admin can edit (Except Real Name and Email)
    if (isAdmin) {
      form.append('major', profile.major || '');
      form.append('birthday', profile.birthday || '');
      form.append('gender', mapGenderToApi(profile.gender));
    }

    // 3. Avatar
    if (profile.avatarFile) {
      form.append('avatar', profile.avatarFile);
    }

    try {
      await userService.updateCurrentUser(form);
      setIsSaving(false);
      await refetchUser();
      if (onUpdateSuccess) {
        onUpdateSuccess();
      }
      navigate('/profile');
    } catch (err) {
      setIsSaving(false);
      setStatusMessage({
        type: 'error',
        text: `Error: ${err.message || 'Failed to update profile.'}`,
      });
    }
  };

  const handleClick = useCallback(ref => {
    ref.current.click();
  }, []);

  const handleAvatarSelect = e => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fileUrl = URL.createObjectURL(file);
    setProfile(prev => ({ ...prev, avatarURL: fileUrl, avatarFile: file }));
  };

  return (
    <div className='mx-auto max-w-4xl'>
      <div className='mb-3 rounded-xl bg-white p-6 shadow-sm'>
        {/* SECTION 1: AVATAR & BASIC INFO (Nickname, Intro) */}
        <div className='mb-6 flex flex-col items-center gap-6 pb-6 sm:flex-row sm:items-start'>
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

          <div className='min-w-0 flex-1 text-center sm:text-left'>
            <div className='mb-1 flex flex-wrap items-center justify-center text-xl font-bold text-gray-900 sm:justify-start'>
              {/* Real Name: Read-only for everyone */}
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
              value={profile.introduction ?? ''}
              onChange={handleChange('introduction')}
              placeholder='Write a short introduction about yourself...'
              rows={4}
              className='mt-3 w-full rounded-md border border-gray-200 bg-gray-50 p-2 text-sm whitespace-pre-wrap text-gray-700 transition hover:border-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500'
            />
          </div>
        </div>

        {/* SECTION 2: PROFILE DETAILS (Role-based access) */}
        <div className='grid grid-cols-1 gap-x-12 gap-y-4 md:grid-cols-2'>
          {/* Email: Always Read-only */}
          <InputField
            label='Gmail'
            value={profile.email}
            readOnly={true}
            type='email'
          />

          {/* Major: Read-only for Student, Editable for Admin */}
          <InputField
            label='Major'
            value={profile.major}
            onChange={handleChange('major')}
            readOnly={isStudent && !isAdmin}
            placeholder='Example: Information Technology'
          />

          {/* Birthday: Read-only for Student, Editable for Admin */}
          <InputField
            label='Date of Birth'
            type='date'
            value={profile.birthday}
            onChange={handleChange('birthday')}
            readOnly={isStudent && !isAdmin}
          />

          {/* Gender: Disabled for Student, Editable for Admin */}
          <div className='col-span-1 flex flex-col'>
            <label className='mb-1 text-sm text-gray-700'>Gender</label>
            <div className='flex h-full items-center space-x-6 pt-1'>
              {['male', 'female', 'other'].map(g => (
                <label
                  key={g}
                  className={`inline-flex items-center text-sm font-medium text-gray-700 ${
                    isStudent && !isAdmin
                      ? 'cursor-not-allowed'
                      : 'cursor-pointer'
                  }`}
                >
                  <input
                    type='radio'
                    name='gender'
                    value={g}
                    checked={profile.gender === g}
                    onChange={handleGenderChange}
                    disabled={isStudent && !isAdmin}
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

        {/* Status Messages */}
        {statusMessage && (
          <div
            className={`mt-4 rounded-lg p-3 ${statusMessage.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}
          >
            {statusMessage.text}
          </div>
        )}

        {/* Action Buttons */}
        <div className='col-span-1 mt-8 flex justify-end md:col-span-2'>
          <button
            onClick={handleSave}
            disabled={isSaving || uploading}
            className='min-w-[150px] rounded-lg bg-orange-600 px-5 py-3 font-semibold text-white shadow-lg transition duration-300 hover:bg-orange-700 disabled:cursor-not-allowed disabled:bg-gray-400'
          >
            {isSaving ? 'Saving...' : uploading ? 'Loading...' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
}
