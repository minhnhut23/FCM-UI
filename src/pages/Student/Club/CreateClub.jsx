import { CheckCircle } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import MemberInputList from '../../../components/form/CreateClub/MemberInputList';
import SignaturePad from '../../../components/form/CreateClub/SignaturePad';
import ApplicationFileInput from '../../../components/form/SendApplication/ApplicationFileInput';
import InputAvatar from '../../../components/gallery/InputAvatar';
import { clubService } from '../../../services/clubService';
import { userService } from '../../../services/userService';

export default function CreateClub() {
  const initialClubForm = {
    name: '',
    introduction: '',
    purpose: '',
    ruleText: '',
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
  const [ruleFile, setRuleFile] = useState(null);
  const [planFile, setPlanFile] = useState(null);

  // ========== TẢI USER HIỆN TẠI VÀ THIẾT LẬP PRESIDENT ==========
  useEffect(() => {
    async function fetchCurrentUser() {
      try {
        const user = await userService.getCurrentUser();
        // Giả định response.data có { id, code, name }

        setCurrentUser(user);

        if (user) {
          const newPresident = {
            id: Date.now(),
            code: user.code, // <--- Đã đổi thành code
            name: user.name, // <--- Đã đổi thành name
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
          ]);
        }
      } catch (error) {
        console.error('Failed to fetch current user:', error);
        // Fallback
        setInitialMembers([
          {
            id: Date.now(),
            code: 'CE000000',
            name: 'President (Error)',
            userId: 'CE000000',
            role: '',
            isPresident: true,
          }, // <--- Đã đổi thành code và name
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
        ]);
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

  // ========== HANDLE AVATAR ==========
  const handleAvatarSelect = e => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (clubForm.avatarUrl.startsWith('blob:')) {
      URL.revokeObjectURL(clubForm.avatarUrl);
    }

    const fileUrl = URL.createObjectURL(file);

    setClubForm(prev => ({
      ...prev,
      avatarUrl: fileUrl,
      avatarFile: file,
    }));

    setUploading(false);
  };

  // ========== FILE SELECT (Rule và Plan) ==========
  const handleFileSelect = (e, fileType) => {
    const file = e.target.files?.[0];
    if (!file) {
      if (fileType === 'rule') setRuleFile(null);
      else setPlanFile(null);
      return;
    }

    if (!file.name.toLowerCase().includes(fileType)) {
      showTemporaryMessage(
        `File name for ${fileType} must contain "${fileType}".`,
        true
      );
      e.target.value = null;
      return;
    }

    if (fileType === 'rule') setRuleFile(file);
    else setPlanFile(file);
  };

  // ========== MEMBERS ==========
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
      }, // <--- Đã đổi thành code và name
    ]);
  };

  const handleRemoveMember = id => {
    if (initialMembers.length <= 2) {
      showTemporaryMessage('A minimum of 3 members is required.', true);
      return;
    }

    setInitialMembers(prev => prev.filter(m => m.id !== id));
  };

  const handleMemberChange = (id, field, value) => {
    setInitialMembers(prev =>
      prev.map(m => (m.id === id ? { ...m, [field]: value } : m))
    );
  };

  // ========== INPUT FORM ==========
  const handleFormChange = e => {
    const { name, value } = e.target;
    setClubForm(prev => ({ ...prev, [name]: value }));
  };

  // Convert base64 signature → File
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
    const ruleTextTrimmed = String(clubForm.ruleText).trim();

    // Validate signature
    if (!signatureAvailable || !canvas) {
      showTemporaryMessage('President signature is required.', true);
      setUploading(false);
      return;
    }

    // Validate rule
    if (!ruleFile && !ruleTextTrimmed) {
      showTemporaryMessage('Rule file or rule text must be provided.', true);
      setUploading(false);
      return;
    }

    // Validate roles
    if (initialMembers.slice(1).some(m => !m.role)) {
      showTemporaryMessage('Each member must have a role.', true);
      setUploading(false);
      return;
    }

    // Validate user ID (kiểm tra đã tìm kiếm và chọn user hợp lệ)
    const isAnyMemberMissingUser = initialMembers.some(
      m => !m.userId || !m.name.trim() || m.name.includes('Can not find user') // <--- Đã đổi thành name
    );
    if (isAnyMemberMissingUser) {
      showTemporaryMessage(
        'Please ensure all members are selected via search and have a valid name.',
        true
      );
      setUploading(false);
      return;
    }

    // Validate plan
    if (!planFile) {
      showTemporaryMessage('Action plan file is required.', true);
      setUploading(false);
      return;
    }

    // Convert signature
    const signatureBase64 = canvas.toDataURL('image/png');
    const signatureFile = dataURLtoFile(signatureBase64, 'signature.png');

    // Convert members → JSON (SỬ DỤNG userId và roleId)
    const membersData = initialMembers.map(m => ({
      userId: m.userId,
      roleId: m.role,
    }));

    // ===== BUILD FORM DATA =====
    const formData = new FormData();
    formData.append('name', clubForm.name);
    formData.append('introduction', clubForm.introduction);
    formData.append('purpose', clubForm.purpose);

    // RULE PROCESSING
    if (ruleFile) {
      formData.append('ruleFile', ruleFile, `rule_${ruleFile.name}`);
      formData.append('ruleText', '');
    } else {
      formData.append('ruleText', ruleTextTrimmed);

      // Gửi file rỗng để làm hài lòng server API
      formData.append(
        'ruleFile',
        new File([], 'empty-rule.txt', {
          type: 'text/plain',
        })
      );
    }

    // PLAN
    formData.append('planFile', planFile, `plan_${planFile.name}`);

    // AVATAR
    if (clubForm.avatarFile) {
      formData.append('avatarFile', clubForm.avatarFile);
    }

    // MEMBERS
    formData.append('membersJson', JSON.stringify(membersData));

    // SIGNATURE
    formData.append('signatureFile', signatureFile, 'signature.png');

    // Debug log
    console.log('===== FORM DATA =====');
    for (const [key, value] of formData.entries()) {
      if (value instanceof File)
        console.log(key, value.name, value.size, value.type);
      else console.log(key, value);
    }
    console.log('=====================');

    // Submit API
    try {
      const response = await clubService.createClub(formData);

      if (response.success) {
        showTemporaryMessage(
          '✅ Hồ sơ CLB đã được gửi thành công và đang chờ xét duyệt.',
          false // isError = false
        );
      } else {
        showTemporaryMessage(response.message || 'Submission failed.', true);
      }
    } catch (err) {
      console.error(err);
      showTemporaryMessage('Server error.', true);
    } finally {
      setUploading(false);
    }
  };

  // Cập nhật cấu trúc mảng để chứa label (Nhãn hiển thị)
  const textAreas = [
    {
      name: 'introduction',
      label: '1. Introduction',
      rows: 3,
      placeholder: 'Giới thiệu về CLB...',
    },
    {
      name: 'purpose',
      label: '2. Purpose',
      rows: 3,
      placeholder: 'Mục đích thành lập CLB...',
    },
    {
      name: 'ruleText',
      label: '3. Rule Text (Optional)',
      rows: 5,
      placeholder:
        'Nội dung điều lệ, quy tắc hoạt động của CLB (nếu không tải file)...',
    },
  ];

  return (
    <div className='flex min-h-screen justify-center'>
      <form
        onSubmit={handleSubmit}
        className='w-full max-w-3xl rounded-lg bg-white p-6 shadow-lg sm:p-8'
      >
        <a href='/stdclb' className='text-sm text-blue-600 hover:underline'>
          ← Back to Clubs
        </a>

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
              {currentUser?.name || 'Loading President...'}{' '}
              {/* <--- Đã đổi thành name */}
              <span className='font-light text-blue-600'>• President</span>
            </h2>
            <p className='text-sm text-gray-500'>
              MSSV: {currentUser?.code || 'CE000000'}
            </p>{' '}
            {/* <--- Đã đổi thành code */}
          </div>
        </div>

        {/* Main Text Inputs */}
        <div className='space-y-5'>
          {/* CLUB NAME INPUT with Label */}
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
              placeholder='Tên CLB viết hoa, không dấu (ví dụ: CE CLUB CODE)'
              className='w-full rounded-xl border border-gray-300 bg-gray-50 p-3'
              required
            />
          </div>

          {/* TEXT AREAS with Label */}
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
                required={field.name !== 'ruleText'}
              />
            </div>
          ))}

          {/* Files */}
          <div className='rounded-xl border border-gray-200 bg-white p-4 shadow-inner'>
            <h3 className='mb-4 text-xl font-bold text-gray-800'>
              Application Documents
            </h3>

            <ApplicationFileInput
              fileType='rule'
              currentFile={ruleFile}
              label='1. Club Rule File'
              handleFileSelect={handleFileSelect}
              isRuleTextFilled={clubForm.ruleText.trim().length > 0}
            />

            <ApplicationFileInput
              fileType='plan'
              currentFile={planFile}
              label='2. Action Plan File (Required)'
              handleFileSelect={handleFileSelect}
              isRuleTextFilled={false}
            />
          </div>

          {/* Members */}
          <MemberInputList
            members={initialMembers}
            onAddMember={handleAddMember}
            onRemoveMember={handleRemoveMember}
            onMemberChange={handleMemberChange}
          />

          {/* Signature */}
          <SignaturePad
            signatureCanvasRef={signaturePadRef}
            onSignatureChange={handleSignatureStatusChange}
            onSuccessMessage={showTemporaryMessage}
          />

          {/* Success message */}
          {successMessage && (
            <div className='fixed right-4 bottom-4 z-50 flex items-center rounded-xl bg-green-500 px-4 py-3 text-white shadow-xl'>
              <CheckCircle className='mr-2' size={20} />
              {successMessage}
            </div>
          )}

          {/* Submit */}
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
