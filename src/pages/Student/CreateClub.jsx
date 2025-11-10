import { CheckCircle } from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import ClubAvatar from '../../components/form/CreateClub/ClubAvatar';

export default function CreateClub() {
  const ROLE_UUID_MAP = {
    president: '8f0a2ad7-22ca-4beb-8a55-541cddec7c58',
    vice_president: 'fa22521a-e699-4f12-9203-21ae56a48c3b',
    treasurer: '70cdf0ec-a289-4170-b240-f7fff6a8c77af',
    secretary: 'a24c9a1f-99ce-4003-8b9c-8ae81ab49444',
    member: 'becae3c2-e400-457c-9760-d255d533b3e2',
  };

  // --- STATE FORM CHÍNH ---
  const initialClubForm = {
    name: '', // Tên CLB
    introduction: '', // Giới thiệu
    purpose: '', // Mục đích
    rule: '', // Nội quy
    plan: '', // Kế hoạch hoạt động
    avatarUrl: '', // URL Preview Avatar
    backgroundUrl: '', // URL Preview Background
  };

  // --- STATE CHUNG ---
  const fileInputRef = useRef(null);
  const backgroundInputRef = useRef(null);
  const [clubForm, setClubForm] = useState(initialClubForm);
  const [uploading, setUploading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // --- STATE THÀNH VIÊN ---
  const [initialMembers, setInitialMembers] = useState([
    { id: Date.now(), studentCode: '', role: 'president' }, // Mặc định người đầu tiên là president
    { id: Date.now() + 1, studentCode: '', role: 'member' },
  ]);

  // Danh sách các Roles có thể chọn
  const roles = [
    { value: 'president', label: 'President' },
    { value: 'vice_president', label: 'Vice President' },
    { value: 'treasurer', label: 'Treasurer' },
    { value: 'secretary', label: 'Secretary' },
    { value: 'member', label: 'Member' },
  ];

  // --- STATE & REF CHỮ KÝ ---
  const signatureCanvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [signatureAvailable, setSignatureAvailable] = useState(false);

  // --- LOGIC CHỮ KÝ (Hàm xử lý state/ref) ---

  // Xóa chữ ký (Hàm này phải nằm ở đây để thay đổi state signatureAvailable)
  const clearSignature = useCallback(() => {
    const canvas = signatureCanvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      setSignatureAvailable(false);
    }
  }, []);

  // Tải chữ ký xuống (Hàm này phải nằm ở đây để truy cập ref)
  const downloadSignature = useCallback(() => {
    const canvas = signatureCanvasRef.current;
    if (signatureAvailable && canvas) {
      const imageURL = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = imageURL;
      link.download = 'ChuKyTruongCLB.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }, [signatureAvailable]);

  // --- LOGIC FORM CHUNG ---

  // Xử lý click để kích hoạt input file (Dùng chung cho cả avatar và background)
  const handleClick = useCallback(ref => {
    ref.current.click();
  }, []);

  // Xử lý chọn ảnh và hiển thị preview (Avatar)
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

  // Xử lý chọn ảnh và hiển thị preview (Background)
  const handleBackgroundSelect = e => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (clubForm.backgroundUrl.startsWith('blob:')) {
      URL.revokeObjectURL(clubForm.backgroundUrl);
    }
    const fileUrl = URL.createObjectURL(file);
    setClubForm(prev => ({
      ...prev,
      backgroundUrl: fileUrl,
      backgroundFile: file,
    }));
    setUploading(false);
  };

  // Xử lý thay đổi trường form
  const handleFormChange = useCallback(e => {
    const { name, value } = e.target;
    setClubForm(prev => ({ ...prev, [name]: value }));
  }, []);

  // Xử lý thành viên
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

  // XỬ LÝ SUBMIT CHÍNH
  const handleSubmit = e => {
    e.preventDefault();

    let signatureBase64 = null;

    if (signatureAvailable) {
      const canvas = signatureCanvasRef.current;
      signatureBase64 = canvas.toDataURL('image/png');
    }

    // 1. CHUẨN BỊ MEMBERS JSON
    const membersData = initialMembers
      .filter(m => m.studentCode.trim() !== '')
      .map(m => ({
        userId: m.studentCode,
        roleId: m.role,
      }));

    // 2. CHUẨN BỊ DỮ LIỆU CUỐI CÙNG
    const formData = {
      // Trường form chính (đã đổi tên theo API)
      name: clubForm.name,
      introduction: clubForm.introduction,
      purpose: clubForm.purpose,
      rule: clubForm.rule,
      plan: clubForm.plan,
      // Các trường File/JSON
      membersJson: JSON.stringify(membersData),
      avatarFile: clubForm.avatarFile ? clubForm.avatarFile.name : null,
      backgroundFile: clubForm.backgroundFile
        ? clubForm.backgroundFile.name
        : null,
      signature: signatureBase64,
      files: null,
    };

    console.log('--- DỮ LIỆU ĐĂNG KÝ CLB ĐÃ CHUẨN BỊ GỬI API ---');
    console.log('Payload:', formData);
    console.log('------------------------------------------');

    setSuccessMessage(
      'Đơn đăng ký CLB đã được ghi nhận thành công! (Kiểm tra console)'
    );
    setTimeout(() => setSuccessMessage(''), 5000);
  };

  // Định nghĩa các trường form lặp lại theo API
  const textAreas = [
    {
      name: 'introduction',
      label: 'Introduction (Mô tả, About club)',
      rows: 3,
    },
    { name: 'purpose', label: 'Purpose (Mục đích, Target)', rows: 3 },
    { name: 'rule', label: 'Rule (Nội quy)', rows: 3 },
    { name: 'plan', label: 'Plan (Kế hoạch hoạt động)', rows: 3 },
  ];

  return (
    <div className='flex min-h-screen justify-center bg-gray-50'>
      <form
        onSubmit={handleSubmit}
        className='my-8 w-full max-w-3xl rounded-lg bg-white p-6 shadow-lg sm:p-8'
      >
        <a href='#' className='text-sm text-blue-500 hover:underline'>
          ← Back to CLB
        </a>

        <h1 className='mt-2 mb-6 text-2xl font-bold text-gray-800'>
          Create new CLUB
        </h1>

        {/* Uploads: Avatar và Background */}
        <div className='mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2'>
          {/* Avatar */}
          <div className='relative'>
            <ClubAvatar
              label='Avatar'
              currentUrl={clubForm.avatarUrl}
              inputRef={fileInputRef}
              onFileSelect={handleAvatarSelect}
              type='avatar'
              handleClick={handleClick}
            />
            <p className='mt-1 text-center text-xs text-gray-500'>avatarFile</p>
          </div>

          {/* Background */}
          <div className='relative'>
            <ClubAvatar
              label='Background Photo'
              currentUrl={clubForm.backgroundUrl}
              inputRef={backgroundInputRef}
              onFileSelect={handleBackgroundSelect}
              type='background'
              handleClick={handleClick}
            />
            <p className='mt-1 text-center text-xs text-gray-500'>
              backgroundFile
            </p>
          </div>
        </div>

        {/* Form Inputs Chính */}
        <div className='space-y-4'>
          {/* Tên CLB */}
          <div className='flex flex-col'>
            <label
              htmlFor='name'
              className='mb-1 text-sm font-medium text-gray-700'
            >
              Club name
            </label>
            <input
              id='name'
              name='name'
              type='text'
              value={clubForm.name}
              onChange={handleFormChange}
              placeholder='name'
              className='rounded-md border border-gray-300 p-2 focus:border-blue-500 focus:ring-blue-500'
              required
            />
          </div>

          {/* Textareas (introduction, purpose, rule, plan) */}
          {textAreas.map(field => (
            <div key={field.name} className='flex flex-col'>
              <label
                htmlFor={field.name}
                className='mb-1 text-sm font-medium text-gray-700'
              >
                {field.label}
              </label>
              <textarea
                id={field.name}
                name={field.name}
                rows={field.rows}
                value={clubForm[field.name]}
                onChange={handleFormChange}
                placeholder={field.name}
                className='rounded-md border border-gray-300 p-2 focus:border-blue-500 focus:ring-blue-500'
                required
              />
            </div>
          ))}

          {/* Danh sách Thành viên (membersJson) */}
          <p className='text-right text-xs text-gray-500'>membersJson</p>
          <MemberInputList
            initialMembers={initialMembers}
            roles={roles}
            handleAddMember={handleAddMember}
            handleRemoveMember={handleRemoveMember}
            handleMemberChange={handleMemberChange}
          />

          {/* Chữ ký (signature) */}
          <p className='text-right text-xs text-gray-500'>signature</p>
          <SignaturePad
            signatureCanvasRef={signatureCanvasRef}
            isDrawing={isDrawing}
            setIsDrawing={setIsDrawing}
            signatureAvailable={signatureAvailable}
            setSignatureAvailable={setSignatureAvailable}
            clearSignature={clearSignature}
            downloadSignature={downloadSignature}
            setSuccessMessage={setSuccessMessage} // Pass success message handler
          />

          {/* Thông báo thành công (thay thế alert) */}
          {successMessage && (
            <div className='fixed right-4 bottom-4 z-50 flex items-center rounded-lg bg-green-500 p-3 text-white shadow-xl transition-all'>
              <CheckCircle className='mr-2' size={20} />
              {successMessage}
            </div>
          )}

          {/* Submit */}
          <div className='flex justify-end pt-6'>
            <button
              type='submit'
              className='rounded-md bg-blue-600 px-6 py-3 text-sm font-medium text-white shadow-md transition-colors hover:bg-blue-700 disabled:bg-gray-400'
              disabled={uploading}
            >
              Xác nhận
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
