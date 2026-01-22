import { CheckCircle } from 'lucide-react';

import { useCallback, useEffect, useRef, useState } from 'react';

import MemberInputList from '../../../components/form/CreateClub/MemberInputList';

import SignaturePad from '../../../components/form/CreateClub/SignaturePad';

import InputAvatar from '../../../components/gallery/InputAvatar';

import { clubService } from '../../../services/clubService';

import { useNavigate } from 'react-router';
import BackButton from '../../../components/common/Frame/AttachedItem/BackButton';
import { userService } from '../../../services/userService';

export default function CreateClub() {
  const initialClubForm = {
    name: '',

    introduction: '',

    purpose: '',

    rule: '', // Khớp Java

    plan: '', // Khớp Java

    avatarUrl: '',

    avatarFile: null,
  };

  const fileInputRef = useRef(null);

  const [clubForm, setClubForm] = useState(initialClubForm);

  const [uploading, setUploading] = useState(false);

  const [successMessage, setSuccessMessage] = useState('');

  const [currentUser, setCurrentUser] = useState(null);

  const [initialMembers, setInitialMembers] = useState([]);

  const signaturePadRef = useRef(null);

  const [signatureAvailable, setSignatureAvailable] = useState(false);

  const navigate = useNavigate();
  // ========== TẢI USER HIỆN TẠI ==========

  useEffect(() => {
    async function fetchCurrentUser() {
      try {
        const user = await userService.getCurrentUser();

        setCurrentUser(user);

        if (user) {
          const newPresident = {
            id: Date.now(),

            code: user.code,

            name: user.name,

            userId: user.id,

            role: '',

            isPresident: true,
          };

          setInitialMembers([
            newPresident,

            {
              id: Date.now() + 1,

              code: '',

              name: '',

              userId: '',

              role: '',

              isPresident: false,
            },

            {
              id: Date.now() + 2,

              code: '',

              name: '',

              userId: '',

              role: '',

              isPresident: false,
            },

            {
              id: Date.now() + 3,

              code: '',

              name: '',

              userId: '',

              role: '',

              isPresident: false,
            },

            {
              id: Date.now() + 4,

              code: '',

              name: '',

              userId: '',

              role: '',

              isPresident: false,
            },
          ]);
        }
      } catch (error) {
        console.error('Failed to fetch current user:', error);
      }
    }

    fetchCurrentUser();
  }, []);

  const showTemporaryMessage = useCallback((message, isError = false) => {
    setSuccessMessage(message);

    setTimeout(() => setSuccessMessage(''), 5000);
  }, []);

  const handleSignatureStatusChange = isAvailable => {
    setSignatureAvailable(isAvailable);
  };

  const handleClick = ref => {
    ref.current.click();
  };

  const handleAvatarSelect = e => {
    const file = e.target.files?.[0];

    if (!file) return;

    const fileUrl = URL.createObjectURL(file);

    setClubForm(prev => ({ ...prev, avatarUrl: fileUrl, avatarFile: file }));
  };

  const handleAddMember = () => {
    setInitialMembers(prev => [
      ...prev,

      {
        id: Date.now(),

        code: '',

        name: '',

        userId: '',

        role: '',

        isPresident: false,
      },
    ]);
  };

  const handleRemoveMember = id => {
    if (initialMembers.length <= 5) {
      showTemporaryMessage('A minimum of 5 members is required.', true);

      return;
    }

    setInitialMembers(prev => prev.filter(m => m.id !== id));
  };

  const handleMemberChange = (id, field, value) => {
    setInitialMembers(prev =>
      prev.map(m => (m.id === id ? { ...m, [field]: value } : m))
    );
  };

  const handleFormChange = e => {
    const { name, value } = e.target;

    setClubForm(prev => ({ ...prev, [name]: value }));
  };

  const dataURLtoFile = (dataurl, filename) => {
    const arr = dataurl.split(',');

    const mime = arr[0].match(/:(.*?);/)[1];

    const bstr = atob(arr[1]);

    let n = bstr.length;

    const u8arr = new Uint8Array(n);

    while (n--) u8arr[n] = bstr.charCodeAt(n);

    return new File([u8arr], filename, { type: mime });
  };

  // ========== SUBMIT ==========

  const handleSubmit = async e => {
    e.preventDefault();

    setUploading(true);

    const canvas = signaturePadRef.current;

    if (!signatureAvailable || !canvas) {
      showTemporaryMessage('President signature is required.', true);

      setUploading(false);

      return;
    }

    const signatureBase64 = canvas.toDataURL('image/png');

    const signatureFile = dataURLtoFile(signatureBase64, 'signature.png');

    const membersData = initialMembers.map(m => ({
      userId: m.userId,

      roleId: m.role,
    }));

    const formData = new FormData();

    formData.append('name', clubForm.name);

    formData.append('introduction', clubForm.introduction);

    formData.append('purpose', clubForm.purpose);

    formData.append('rule', clubForm.rule);

    formData.append('plan', clubForm.plan);

    formData.append('membersJson', JSON.stringify(membersData));

    if (clubForm.avatarFile) {
      formData.append('avatarFile', clubForm.avatarFile);
    }

    formData.append('signatureFile', signatureFile, 'signature.png');

    try {
      const response = await clubService.createClub(formData);

      if (response.status === 200 || response.status === 201) {
        showTemporaryMessage('Club created successfully!');
        // Tùy chọn: Reset form hoặc chuyển hướng sau khi thành công
        setClubForm(initialClubForm);
        navigate('/stdclb', {
          state: {
            activeTab: 'Administered',
            message:
              'Club creation request submitted successfully! Status: Pending',
          },
        });
      } else {
        // Nếu service của bạn đã bóc tách dữ liệu và trả về object tùy chỉnh
        // Hãy kiểm tra cấu trúc thực tế bằng console.log(response)
        showTemporaryMessage(
          response.data?.message || 'Submission failed.',
          true
        );
      }
    } catch (err) {
      // Axios ném lỗi vào đây nếu status code nằm ngoài khoảng 2xx
      const errorMsg = err.response?.data?.message || 'Server error.';
      showTemporaryMessage(errorMsg, true);
      console.error('Submit error:', err);
    } finally {
      setUploading(false);
    }
  };

  const textAreas = [
    {
      name: 'introduction',
      label: 'Introduction',
      rows: 3,
      placeholder: 'Introduction about the club...',
    },

    {
      name: 'purpose',
      label: 'Purpose',
      rows: 4,
      placeholder: 'Establishment purpose...',
    },

    {
      name: 'rule',
      label: 'Rule',
      rows: 5,
      placeholder: 'Charter contents, operating rules...',
    },

    {
      name: 'plan',
      label: 'Action Plan',
      rows: 5,
      placeholder: 'Detailed action plan...',
    },
  ];

  return (
    <div className='flex min-h-screen justify-center'>
      <form
        onSubmit={handleSubmit}
        className='w-full max-w-3xl rounded-lg bg-white p-6 shadow-lg sm:p-8'
      >
        <BackButton />

        <h1 className='mt-2 mb-6 text-2xl font-bold text-gray-800'>
          Create new CLUB
        </h1>

        {/* Avatar / President Info */}

        <div className='mb-8 flex items-center gap-6 rounded-lg p-4'>
          <InputAvatar
            label=''
            currentUrl={clubForm.avatarUrl}
            inputRef={fileInputRef}
            onFileSelect={handleAvatarSelect}
            handleClick={handleClick}
            uploading={uploading}
          />

          <div>
            <h2 className='text-lg font-semibold text-gray-700'>
              {currentUser?.name || 'Loading President...'}

              <span className='font-light text-blue-600'> • President</span>
            </h2>

            <p className='text-sm text-gray-500'>
              Code: {currentUser?.code || 'CE000000'}
            </p>
          </div>
        </div>

        <div className='space-y-5'>
          <div>
            <label
              htmlFor='name'
              className='mb-1 block text-lg font-medium text-gray-700'
            >
              Club Name
            </label>

            <input
              id='name'
              name='name'
              type='text'
              value={clubForm.name}
              onChange={handleFormChange}
              className='w-full rounded-xl border border-gray-300 bg-gray-50 p-3'
              required
            />
          </div>

          {textAreas.map(field => (
            <div key={field.name}>
              <label
                htmlFor={field.name}
                className='mb-1 block text-lg font-medium text-gray-700'
              >
                {field.label}
              </label>

              <textarea
                id={field.name}
                name={field.name}
                rows={field.rows}
                value={clubForm[field.name]}
                onChange={handleFormChange}
                placeholder={field.placeholder}
                className='w-full rounded-xl border border-gray-300 bg-gray-50 p-3'
                style={{ whiteSpace: 'pre-wrap' }}
                required
              />
            </div>
          ))}

          <MemberInputList
            members={initialMembers}
            onAddMember={handleAddMember}
            onRemoveMember={handleRemoveMember}
            onMemberChange={handleMemberChange}
          />

          <SignaturePad
            signatureCanvasRef={signaturePadRef}
            onSignatureChange={handleSignatureStatusChange}
            onSuccessMessage={showTemporaryMessage}
          />

          {successMessage && (
            <div className='fixed right-4 bottom-4 z-50 flex items-center rounded-xl bg-green-500 px-4 py-3 text-white shadow-xl'>
              <CheckCircle className='mr-2' size={20} />

              {successMessage}
            </div>
          )}

          <div className='flex justify-end pt-8'>
            <button
              type='submit'
              className='rounded-xl bg-blue-600 px-8 py-3 text-base font-medium text-white shadow-md hover:bg-blue-700'
              disabled={uploading}
            >
              Confirm
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
