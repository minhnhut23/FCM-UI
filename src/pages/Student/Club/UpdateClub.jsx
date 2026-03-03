import { CheckCircle, XCircle } from 'lucide-react';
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
  const fileInputRef = useRef(null);

  const [clubForm, setClubForm] = useState({
    name: '',
    introduction: '',
    rule: '',
    avatarUrl: '',
    avatarFile: null,
  });

  const [uploading, setUploading] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [signatureAvailable, setSignatureAvailable] = useState(false);

  // ===== TOAST STATE =====
  const [toast, setToast] = useState({
    message: '',
    type: '', // success | error
  });

  // ===== FETCH DATA =====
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
        showToast('Failed to load club data.', 'error');
      } finally {
        setUploading(false);
      }
    }
    if (id) fetchData();
  }, [id]);

  // ===== TOAST HELPER =====
  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: '', type: '' }), 5000);
  }, []);

  // ===== AVATAR =====
  const handleOpenFileInput = () => {
    fileInputRef.current?.click();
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

  // ===== SIGNATURE =====
  const dataURLtoFile = (dataurl, filename) => {
    const arr = dataurl.split(',');
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) u8arr[n] = bstr.charCodeAt(n);
    return new File([u8arr], filename, { type: mime });
  };

  // ===== SUBMIT =====
  const handleSubmit = async e => {
    e.preventDefault();
    setUploading(true);

    if (!signatureAvailable || !signaturePadRef.current) {
      showToast('President signature is required!', 'error');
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

      await clubService.updateClub(id, formData);
      showToast('Club updated successfully!', 'success');
    } catch (err) {
      showToast(err.response?.data?.error || 'Update failed.', 'error');
    } finally {
      setUploading(false);
    }
  };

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
          <InputAvatar
            label='Avatar'
            currentUrl={clubForm.avatarUrl}
            inputRef={fileInputRef}
            onFileSelect={handleAvatarSelect}
            handleClick={handleOpenFileInput}
            uploading={uploading}
          />
          <div>
            <h2 className='text-lg font-semibold text-gray-700'>
              {currentUser?.name}
              <span className='font-light text-blue-600'> • President</span>
            </h2>
            <p className='text-sm text-gray-500'>Code: {currentUser?.code}</p>
          </div>
        </div>

        <div className='space-y-6'>
          <input
            name='name'
            value={clubForm.name}
            onChange={handleFormChange}
            className='w-full rounded-xl border p-3'
            required
          />

          <textarea
            name='introduction'
            rows={4}
            value={clubForm.introduction}
            onChange={handleFormChange}
            className='w-full rounded-xl border p-3'
            required
          />

          <textarea
            name='rule'
            rows={6}
            value={clubForm.rule}
            onChange={handleFormChange}
            className='w-full rounded-xl border p-3'
            required
          />

          <SignaturePad
            signatureCanvasRef={signaturePadRef}
            onSignatureChange={setSignatureAvailable}
            onSuccessMessage={msg => showToast(msg, 'success')}
          />

          <div className='flex justify-end pt-8'>
            <button
              type='submit'
              disabled={uploading}
              className='rounded-xl bg-blue-600 px-10 py-3 text-white'
            >
              {uploading ? 'Updating...' : 'Update'}
            </button>
          </div>
        </div>
      </form>

      {/* ===== TOAST ===== */}
      {toast.message && (
        <div
          className={`fixed right-4 bottom-4 z-50 flex items-center rounded-xl px-4 py-3 text-white shadow-xl ${toast.type === 'success' ? 'bg-green-500' : 'bg-red-500'}`}
        >
          {toast.type === 'success' ? (
            <CheckCircle className='mr-2' size={20} />
          ) : (
            <XCircle className='mr-2' size={20} />
          )}
          {toast.message}
        </div>
      )}
    </div>
  );
}
