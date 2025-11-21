import { CheckCircle } from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import MemberInputList from '../../components/form/CreateClub/MemberInputList';
import SignaturePad from '../../components/form/CreateClub/SignaturePad';
import InputAvatar from '../../components/gallery/InputAvatar';

export default function CreateClub() {
  const initialClubForm = {
    name: '',
    introduction: '',
    purpose: '',
    rule: '',
    plan: '',
    avatarUrl: '',
    backgroundUrl: '',
  };

  const fileInputRef = useRef(null);

  const [clubForm, setClubForm] = useState(initialClubForm);
  const [uploading, setUploading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const [initialMembers, setInitialMembers] = useState([
    { id: Date.now(), studentCode: '', role: 'president' },
    { id: Date.now() + 1, studentCode: '', role: 'member' },
  ]);

  const signatureCanvasRef = useRef(null);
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

  const handleFormChange = useCallback(e => {
    const { name, value } = e.target;
    setClubForm(prev => ({ ...prev, [name]: value }));
  }, []);

  const handleAddMember = () => {
    setInitialMembers(prev => [
      ...prev,
      { id: Date.now(), studentCode: '', role: 'member' },
    ]);
  };

  const handleRemoveMember = idToRemove => {
    setInitialMembers(prev => prev.filter(member => member.id !== idToRemove));
  };

  const handleMemberChange = (id, field, value) => {
    setInitialMembers(prev =>
      prev.map(member =>
        member.id === id ? { ...member, [field]: value } : member
      )
    );
  };

  const handleSubmit = e => {
    e.preventDefault();
    let signatureBase64 = null;
    if (signatureAvailable) {
      const canvas = signatureCanvasRef.current;
      signatureBase64 = canvas.toDataURL('image/png');
    }

    const membersData = initialMembers
      .filter(m => m.studentCode.trim() !== '')
      .map(m => ({
        userId: m.studentCode,
        roleId: m.role,
      }));

    const formData = {
      name: clubForm.name,
      introduction: clubForm.introduction,
      purpose: clubForm.purpose,
      rule: clubForm.rule,
      plan: clubForm.plan,
      membersJson: JSON.stringify(membersData),
      avatarFile: clubForm.avatarFile ? clubForm.avatarFile.name : null,
      backgroundFile: clubForm.backgroundFile
        ? clubForm.backgroundFile.name
        : null,
      signature: signatureBase64,
      files: null,
    };

    console.log('Payload:', formData);
    setSuccessMessage(
      'Đơn đăng ký CLB đã được ghi nhận thành công! (Kiểm tra console)'
    );
    setTimeout(() => setSuccessMessage(''), 5000);
  };

  const textAreas = [
    { name: 'introduction', rows: 3, placeholder: 'Introduction (About club)' },
    { name: 'purpose', rows: 3, placeholder: 'Purpose (Club target)' },
    { name: 'rule', rows: 3, placeholder: 'Rule (Club regulations)' },
    { name: 'plan', rows: 3, placeholder: 'Plan (Activity plan)' },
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

          {/* Members */}
          <MemberInputList
            members={initialMembers}
            onAddMember={handleAddMember}
            onRemoveMember={handleRemoveMember}
            onMemberChange={handleMemberChange}
          />

          {/* Signature */}
          <SignaturePad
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
