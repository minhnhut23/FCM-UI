import { CheckCircle, FileText, X } from 'lucide-react';
import { useCallback, useMemo, useRef, useState } from 'react';
import MemberInputList from '../../components/form/CreateClub/MemberInputList';
import SignaturePad from '../../components/form/CreateClub/SignaturePad';
import InputAvatar from '../../components/gallery/InputAvatar';
import { clubService } from '../../services/clubService';

export default function CreateClub() {
  const initialClubForm = {
    name: '',
    introduction: '',
    purpose: '',
    rule: '',
    file: '',
    avatarUrl: '',
    backgroundUrl: '',
  };

  const fileInputRef = useRef(null);

  const [clubForm, setClubForm] = useState(initialClubForm);
  const [uploading, setUploading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [applicationFiles, setApplicationFiles] = useState([]);

  const [initialMembers, setInitialMembers] = useState(
    useMemo(
      () => [
        { id: Date.now(), studentCode: 'CE000000', role: '' }, // Thành viên 1: President
        { id: Date.now() + 1, studentCode: '', role: '' }, // Thành viên 2
        { id: Date.now() + 2, studentCode: '', role: '' }, // Thành viên 3
      ],
      []
    )
  );
  // Logic Signature
  const signaturePadRef = useRef(null);
  const [signatureAvailable, setSignatureAvailable] = useState(false);

  const showTemporaryMessage = useCallback((message, isError = false) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(''), 5000);
  }, []);

  const handleSignatureStatusChange = useCallback(isAvailable => {
    setSignatureAvailable(isAvailable);
  }, []);

  const handleClick = useCallback(ref => {
    ref.current.click();
  }, []);

  // Logic avatar
  const handleAvatarSelect = e => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (clubForm.avatarUrl.startsWith('blob:')) {
      URL.revokeObjectURL(clubForm.avatarUrl);
    }
    const fileUrl = URL.createObjectURL(file);
    setClubForm(prev => ({ ...prev, avatarUrl: fileUrl, avatarFile: file }));
    setUploading(false);
  };
  // Logic Files
  const handleFilesSelect = e => {
    const files = Array.from(e.target.files);
    if (files.length > 5) {
      showTemporaryMessage('Only a maximum of 5 files is allowed.', true);
      return;
    }
    setApplicationFiles(files);
  };

  // Logic member
  const handleAddMember = () => {
    setInitialMembers(prev => [
      ...prev,
      { id: Date.now(), studentCode: '', role: '' },
    ]);
  };

  const handleRemoveMember = idToRemove => {
    if (initialMembers.length <= 2) {
      showTemporaryMessage(
        'Cannot remove. The application requires a minimum of two initial members besides the President (e.g., Vice President and Secretary).',
        true
      );
      return;
    }
    setInitialMembers(prev => prev.filter(member => member.id !== idToRemove));
  };

  const handleMemberChange = (id, field, value) => {
    setInitialMembers(prev =>
      prev.map(member =>
        member.id === id ? { ...member, [field]: value } : member
      )
    );
  };

  // Submit form
  const handleFormChange = useCallback(e => {
    const { name, value } = e.target;
    setClubForm(prev => ({ ...prev, [name]: value }));
  }, []);

  const dataURLtoFile = (dataurl, filename) => {
    const arr = dataurl.split(',');
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new File([u8arr], filename, { type: mime });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setUploading(true);

    const canvas = signaturePadRef.current;

    // ✅ Validate chữ ký
    if (!signatureAvailable || !canvas) {
      showTemporaryMessage('President signature is required.', true);
      setUploading(false);
      return;
    }

    // ✅ Validate role members (trừ president)
    const isAnyMemberMissingRole = initialMembers.slice(1).some(m => !m.role);
    if (isAnyMemberMissingRole) {
      showTemporaryMessage('Please assign roles for all members.', true);
      setUploading(false);
      return;
    }

    // ✅ Validate studentCode
    const isAnyMemberMissingCode = initialMembers.some(
      m => !m.studentCode.trim()
    );
    if (isAnyMemberMissingCode) {
      showTemporaryMessage('Please enter all student codes.', true);
      setUploading(false);
      return;
    }

    // ✅ Convert signature
    const signatureBase64 = canvas.toDataURL('image/png');
    const signatureFile = dataURLtoFile(signatureBase64, 'signature.png');

    // ✅ membersJson đúng format API
    const membersData = initialMembers.map(m => ({
      userId: m.studentCode,
      roleId: m.role,
    }));

    // ✅ Build FormData
    const formData = new FormData();
    formData.append('name', clubForm.name);
    formData.append('introduction', clubForm.introduction);
    formData.append('purpose', clubForm.purpose);
    formData.append('rule', clubForm.rule);
    formData.append('membersJson', JSON.stringify(membersData));
    formData.append('signature', signatureFile);

    if (clubForm.avatarFile) {
      formData.append('avatarFile', clubForm.avatarFile);
    }

    applicationFiles.forEach(file => {
      formData.append('files[]', file);
    });

    // ✅ CALL API
    try {
      const response = await clubService.createClub(formData);

      if (response.success) {
        showTemporaryMessage('Club proposal submitted successfully!');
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

  const textAreas = [
    { name: 'introduction', rows: 3, placeholder: 'Introduction (About club)' },
    { name: 'purpose', rows: 3, placeholder: 'Purpose (Club target)' },
    { name: 'rule', rows: 3, placeholder: 'Rule (Club regulations)' },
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
          {' '}
          Create new CLUB
        </h1>

        {/* Avatar Upload */}
        <div className='mb-8 flex items-center gap-6 rounded-lg p-4'>
          <InputAvatar
            label=''
            currentUrl={clubForm.avatarUrl}
            inputRef={fileInputRef}
            onFileSelect={handleAvatarSelect}
            handleClick={handleClick}
            uploading={uploading}
          />
          {/* Thông tin mặc định của Trưởng CLB */}
          <div>
            <h2 className='text-lg font-semibold text-gray-700'>
              Tên sinh viên{' '}
              <span className='font-light text-blue-600'>• President</span>
            </h2>
            <p className='text-sm text-gray-500'>CE000000</p>
          </div>
        </div>

        {/* Main Inputs */}
        <div className='space-y-5'>
          <input
            id='name'
            name='name'
            type='text'
            value={clubForm.name}
            onChange={handleFormChange}
            placeholder='Club Name'
            className='w-full rounded-xl border border-gray-300 bg-gray-50 p-3 text-gray-800 shadow-sm focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200'
            required
          />
          {textAreas.map(field => (
            <textarea
              key={field.name}
              id={field.name}
              name={field.name}
              rows={field.rows}
              value={clubForm[field.name]}
              onChange={handleFormChange}
              placeholder={field.placeholder}
              className='w-full rounded-xl border border-gray-300 bg-gray-50 p-3 text-gray-800 shadow-sm focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200'
              required
            />
          ))}
          <div className='rounded-xl border border-gray-200 bg-white p-4 shadow-inner'>
            <label
              htmlFor='applicationFiles'
              className='mb-3 block flex items-center text-lg font-semibold text-gray-700'
            >
              <FileText size={20} className='mr-2 text-red-500' /> Application
              Files (Max 5)
            </label>
            <input
              id='applicationFiles'
              type='file'
              name='applicationFiles'
              multiple
              // Cho phép chọn các loại tệp tài liệu phổ biến
              accept='.pdf,.doc,.docx,.xlsx,.pptx'
              onChange={handleFilesSelect}
              className='w-full cursor-pointer rounded-xl border border-gray-300 bg-gray-50 p-3 text-gray-800 shadow-sm file:mr-4 file:rounded-full file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-blue-700 hover:file:bg-blue-100'
            />

            {/* Display selected files */}
            {applicationFiles.length > 0 && (
              <div className='mt-3 space-y-1'>
                <p className='text-sm font-medium text-gray-600'>
                  Selected Files:
                </p>
                {applicationFiles.map((f, index) => (
                  <div
                    key={index}
                    className='flex items-center rounded-lg bg-gray-100 p-2 text-xs text-gray-700'
                  >
                    <span className='truncate'>{f.name}</span>
                  </div>
                ))}
              </div>
            )}
            {/* Validation check for minimum files */}
            {applicationFiles.length < 2 && (
              <p className='mt-2 text-sm text-red-500'>
                <X size={16} className='mr-1 inline' /> A minimum of 2 files
                (e.g., Club Rule/Constitution and Action Plan) is highly
                recommended.
              </p>
            )}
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
          {/* Submit button */}
          <div className='flex justify-end pt-8'>
            <button
              type='submit'
              className='rounded-xl bg-blue-600 px-8 py-3 text-base font-medium text-white shadow-md transition-all hover:scale-105 hover:bg-blue-700 active:scale-95 disabled:bg-gray-400'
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
