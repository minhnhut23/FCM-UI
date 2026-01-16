import { CheckCircle } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router';
import BackButton from '../../../components/common/Frame/AttachedItem/BackButton';
import SignaturePad from '../../../components/form/CreateClub/SignaturePad';
import InputAvatar from '../../../components/gallery/InputAvatar';
import { clubService } from '../../../services/clubService';
import { userService } from '../../../services/userService';

export default function UpdateClub() {
  const { id } = useParams();
  const signaturePadRef = useRef(null);
  const fileInputRef = useRef(null); // Ref dùng cho InputAvatar

  const [clubForm, setClubForm] = useState({
    name: '',
    introduction: '',
    rule: '',
    avatarUrl: '',
    avatarFile: null,
  });

  const [uploading, setUploading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [signatureAvailable, setSignatureAvailable] = useState(false);

  // 1. FETCH DATA
  useEffect(() => {
    async function fetchData() {
      try {
        setUploading(true);
        const [user, data] = await Promise.all([
          userService.getCurrentUser(),
          clubService.fetchClubDetails(id),
        ]);

        setCurrentUser(user);
        setClubForm({
          name: data.name || '',
          introduction: data.introduction || '',
          rule: data.rule || '',
          avatarUrl: data.avatarUrl || '',
          avatarFile: null,
        });
      } catch (error) {
        console.error('Failed to fetch:', error);
      } finally {
        setUploading(false);
      }
    }
    if (id) fetchData();
  }, [id]);

  // 2. XỬ LÝ CLICK MỞ FILE (Sửa lỗi handleClick)
  const handleOpenFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleAvatarSelect = e => {
    const file = e.target.files?.[0];
    if (!file) return;
    setClubForm(prev => ({
      ...prev,
      avatarUrl: URL.createObjectURL(file),
      avatarFile: file,
    }));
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

  // 3. SUBMIT FORM (Khớp UpdateClubRequestDTO)
  const handleSubmit = async e => {
    e.preventDefault();
    setUploading(true);

    if (!signatureAvailable || !signaturePadRef.current) {
      showTemporaryMessage('President signature is required!');
      setUploading(false);
      return;
    }

    try {
      const signatureFile = dataURLtoFile(
        signaturePadRef.current.toDataURL('image/png'),
        'update_signature.png'
      );

      const formData = new FormData();
      formData.append('name', clubForm.name);
      formData.append('introduction', clubForm.introduction);
      formData.append('rule', clubForm.rule);
      formData.append('signatureFile', signatureFile);

      if (clubForm.avatarFile) {
        formData.append('avatarFile', clubForm.avatarFile);
      }

      const response = await clubService.updateClub(id, formData);
      if (response) {
        showTemporaryMessage('Club updated successfully!');
      }
    } catch (err) {
      showTemporaryMessage(err.response?.data?.message || 'Update failed.');
    } finally {
      setUploading(false);
    }
  };

  const showTemporaryMessage = useCallback(message => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(''), 5000);
  }, []);

  return (
    <div className='flex min-h-screen justify-center'>
      <form
        onSubmit={handleSubmit}
        className='w-full max-w-3xl rounded-lg bg-white p-6 shadow-lg sm:p-8'
      >
        <BackButton />

        <h1 className='mt-2 mb-6 text-2xl font-bold text-gray-800'>
          Update Club Information
        </h1>

        <div className='mb-8 flex items-center gap-6 rounded-lg p-4'>
          {/* TRUYỀN HÀM MỞ FILE ĐÃ SỬA */}
          <InputAvatar
            label={'Avatar'}
            currentUrl={clubForm.avatarUrl}
            inputRef={fileInputRef}
            onFileSelect={handleAvatarSelect}
            handleClick={handleOpenFileInput}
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
        <div className='space-y-6'>
          <div>
            <label className='mb-1 block text-lg font-medium text-gray-700'>
              Club Name
            </label>
            <input
              name='name'
              type='text'
              value={clubForm.name}
              onChange={handleFormChange}
              className='w-full rounded-xl border border-gray-300 p-3 font-semibold text-gray-700 outline-none focus:border-blue-500'
              required
            />
          </div>

          <div>
            <label className='mb-1 block text-lg font-medium text-gray-700'>
              Introduction
            </label>
            <textarea
              name='introduction'
              rows={4}
              value={clubForm.introduction}
              onChange={handleFormChange}
              className='w-full rounded-xl border border-gray-300 bg-gray-50 p-3 outline-none focus:border-blue-500'
              required
            />
          </div>

          <div>
            <label className='mb-1 block text-lg font-medium text-gray-700'>
              Rule
            </label>
            <textarea
              name='rule'
              rows={6}
              value={clubForm.rule}
              onChange={handleFormChange}
              className='w-full rounded-xl border border-gray-300 bg-gray-50 p-3 outline-none focus:border-blue-500'
              required
            />
          </div>

          <div className='mt-8'>
            <SignaturePad
              signatureCanvasRef={signaturePadRef}
              onSignatureChange={setSignatureAvailable}
              onSuccessMessage={showTemporaryMessage}
            />
          </div>

          {successMessage && (
            <div className='animate-in fade-in slide-in-from-bottom-5 fixed right-4 bottom-4 z-50 flex items-center rounded-xl bg-green-500 px-4 py-3 text-white shadow-xl'>
              <CheckCircle className='mr-2' size={20} />
              {successMessage}
            </div>
          )}

          <div className='flex justify-end pt-8'>
            <button
              type='submit'
              className='rounded-xl bg-blue-600 px-10 py-3 text-base font-bold text-white shadow-md hover:bg-blue-700 disabled:bg-gray-400'
              disabled={uploading}
            >
              {uploading ? 'Updating...' : 'Update'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
