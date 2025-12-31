import { Camera, CheckCircle, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import SignaturePad from '../../../components/form/CreateClub/SignaturePad';
import { clubService } from '../../../services/clubService';
import { eventService } from '../../../services/eventService';

export default function CreateEvent() {
  const navigate = useNavigate();
  const [selectedImages, setSelectedImages] = useState([]);
  const [clubs, setClubs] = useState([]);
  const [successMessage, setSuccessMessage] = useState('');

  const signaturePadRef = useRef(null);
  const [signatureAvailable, setSignatureAvailable] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  useEffect(() => {
    const fetchClubs = async () => {
      try {
        const response = await clubService.fetchAllClubs();
        setClubs(response || []);
      } catch (error) {
        console.error('Error loading clubs:', error);
      }
    };
    fetchClubs();
  }, []);

  const showTemporaryMessage = useCallback(message => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(''), 5000);
  }, []);

  const handleImagesChange = e => {
    const files = Array.from(e.target.files || []);
    const newImages = files.map(file => ({
      file: file,
      preview: URL.createObjectURL(file),
    }));
    setSelectedImages(prev => [...prev, ...newImages]);
    e.target.value = null;
  };

  const removeImage = index => {
    setSelectedImages(prev => {
      const updated = [...prev];
      URL.revokeObjectURL(updated[index].preview);
      updated.splice(index, 1);
      return updated;
    });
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

  const onSubmit = async data => {
    const canvas = signaturePadRef.current;
    if (!signatureAvailable || !canvas) {
      showTemporaryMessage('Official signature is required.');
      return;
    }

    const formData = new FormData();
    Object.keys(data).forEach(key => {
      if (key !== 'organizers') formData.append(key, data[key]);
    });

    if (data.organizers) {
      data.organizers.forEach(id => formData.append('organizers', id));
    }

    selectedImages.forEach(img => formData.append('images', img.file));

    const signatureBase64 = canvas.toDataURL('image/png');
    formData.append(
      'signatureFile',
      dataURLtoFile(signatureBase64, 'signature.png')
    );

    try {
      await eventService.createEvent(formData);
      showTemporaryMessage('✅ Event proposal submitted successfully.');
      setTimeout(() => navigate(-1), 2000);
    } catch (error) {
      showTemporaryMessage('Submission failed: ' + error.message);
    }
  };

  return (
    <div className='flex min-h-screen justify-center p-4'>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className='w-full max-w-3xl rounded-lg bg-white p-6 shadow-lg sm:p-8'
      >
        <button
          onClick={() => navigate(-1)}
          className='text-sm text-blue-600 hover:underline'
        >
          ← Back to Events
        </button>

        <h1 className='mt-2 mb-6 text-2xl font-bold text-gray-800'>
          Create new EVENT
        </h1>

        <div className='space-y-5'>
          {/* Event Name */}
          <div>
            <label className='mb-1 block text-lg font-medium text-gray-700'>
              Event Name
            </label>
            <input
              type='text'
              {...register('name', { required: true })}
              className='w-full rounded-xl border border-gray-300 bg-gray-50 p-3 outline-none focus:ring-2 focus:ring-blue-500/20'
              required
            />
          </div>

          {/* Organizers */}
          <div>
            <label className='mb-1 block text-lg font-medium text-gray-700'>
              Organizing Entities
            </label>
            <select
              multiple
              {...register('organizers', { required: true })}
              className='min-h-[100px] w-full rounded-xl border border-gray-300 bg-gray-50 p-3 text-sm outline-none'
            >
              {clubs.map(club => (
                <option key={club.id} value={club.id} className='px-2 py-1'>
                  {club.name}
                </option>
              ))}
            </select>
            <p className='mt-1 text-xs text-gray-400 italic'>
              Hold Ctrl/Cmd to select multiple
            </p>
          </div>

          {/* Logistics Row */}
          <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
            <div>
              <label className='mb-1 block text-lg font-medium text-gray-700'>
                Start Date & Time
              </label>
              <div className='flex gap-2'>
                <input
                  type='date'
                  {...register('startDate', { required: true })}
                  className='w-full rounded-xl border border-gray-300 bg-gray-50 p-3 text-sm'
                  required
                />
                <input
                  type='time'
                  {...register('startTime', { required: true })}
                  className='w-full rounded-xl border border-gray-300 bg-gray-50 p-3 text-sm'
                  required
                />
              </div>
            </div>
            <div>
              <label className='mb-1 block text-lg font-medium text-gray-700'>
                End Date & Time
              </label>
              <div className='flex gap-2'>
                <input
                  type='date'
                  {...register('endDate', { required: true })}
                  className='w-full rounded-xl border border-gray-300 bg-gray-50 p-3 text-sm'
                  required
                />
                <input
                  type='time'
                  {...register('endTime', { required: true })}
                  className='w-full rounded-xl border border-gray-300 bg-gray-50 p-3 text-sm'
                  required
                />
              </div>
            </div>
          </div>

          {/* Location & Budget */}
          <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
            <div>
              <label className='mb-1 block text-lg font-medium text-gray-700'>
                Venue Location
              </label>
              <input
                type='text'
                {...register('location', { required: true })}
                className='w-full rounded-xl border border-gray-300 bg-gray-50 p-3'
                required
              />
            </div>
            <div>
              <label className='mb-1 block text-lg font-medium text-gray-700'>
                Budget (VND)
              </label>
              <input
                type='number'
                {...register('budget', { required: true })}
                className='w-full rounded-xl border border-gray-300 bg-gray-50 p-3'
                required
              />
            </div>
          </div>

          {/* Details */}
          <div>
            <label className='mb-1 block text-lg font-medium text-gray-700'>
              Introduction
            </label>
            <textarea
              {...register('introduction', { required: true })}
              rows={2}
              className='w-full rounded-xl border border-gray-300 bg-gray-50 p-3 outline-none'
              required
            />
          </div>

          <div>
            <label className='mb-1 block text-lg font-medium text-gray-700'>
              Full Content & Plan
            </label>
            <textarea
              {...register('content', { required: true })}
              rows={5}
              className='w-full rounded-xl border border-gray-300 bg-gray-50 p-3 outline-none'
              required
            />
          </div>

          {/* Media Section */}
          <div>
            <label className='mb-2 block text-lg font-medium text-gray-700'>
              Supporting Media
            </label>
            <div className='flex flex-wrap gap-3'>
              <input
                type='file'
                multiple
                accept='image/*'
                onChange={handleImagesChange}
                className='hidden'
                id='event-imgs'
              />
              <label
                htmlFor='event-imgs'
                className='flex h-20 w-20 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100'
              >
                <Camera size={20} className='text-gray-400' />
                <span className='mt-1 text-[10px] font-bold text-gray-400 uppercase'>
                  Add
                </span>
              </label>
              {selectedImages.map((img, i) => (
                <div key={i} className='group relative h-20 w-20'>
                  <img
                    src={img.preview}
                    className='h-full w-full rounded-xl border border-gray-200 object-cover'
                    alt='preview'
                  />
                  <button
                    type='button'
                    onClick={() => removeImage(i)}
                    className='absolute -top-1 -right-1 rounded-full bg-red-500 p-1 text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100'
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Signature */}
          <div className='pt-4'>
            <label className='mb-1 block text-lg font-medium text-gray-700'>
              Authorizing Signature
            </label>
            <SignaturePad
              signatureCanvasRef={signaturePadRef}
              onSignatureChange={status => setSignatureAvailable(status)}
              onSuccessMessage={showTemporaryMessage}
            />
          </div>

          {/* Toast Message */}
          {successMessage && (
            <div className='fixed right-4 bottom-4 z-50 flex items-center rounded-xl bg-green-500 px-4 py-3 text-white shadow-xl'>
              <CheckCircle className='mr-2' size={20} />
              {successMessage}
            </div>
          )}

          {/* Submit */}
          <div className='flex justify-end pt-6'>
            <button
              type='submit'
              disabled={isSubmitting}
              className='rounded-xl bg-blue-600 px-10 py-3 text-base font-medium text-white shadow-md transition-colors hover:bg-blue-700 disabled:bg-gray-400'
            >
              {isSubmitting ? 'Submitting...' : 'Confirm'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
