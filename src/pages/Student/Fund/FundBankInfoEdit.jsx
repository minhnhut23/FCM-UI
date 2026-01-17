import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import BackButton from '../../../components/common/Frame/AttachedItem/BackButton';

export default function FundBankInfoEdit() {
  const navigate = useNavigate();
  const { clubId } = useParams();

  const [formData, setFormData] = useState({
    bankName: '',
    accountNumber: '',
    accountName: '',
    amount: '',
  });

  const handleChange = field => e => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const handleSave = () => {
    // TODO: Call API fundService.updateBankInfo(clubId, formData)
    console.log('Saving bank info:', formData);
  };

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div className='p-4 sm:p-6'>
      {/* Back button */}
      <BackButton />

      {/* Title */}
      <h1 className='mb-6 text-xl font-semibold text-gray-800'>
        Fund Transfer Information for &lt;Club Name&gt;
      </h1>

      {/* Main Content */}
      <div className='flex flex-col gap-8 lg:flex-row lg:items-start'>
        {/* Left: Form */}
        <div className='max-w-md flex-1 space-y-4'>
          {/* Bank Name */}
          <div>
            <label className='mb-1 block text-sm text-gray-600'>
              Bank Name
            </label>
            <input
              type='text'
              placeholder='Enter bank name'
              value={formData.bankName}
              onChange={handleChange('bankName')}
              className='w-full rounded-full bg-gray-100 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300'
            />
          </div>

          {/* Account Number */}
          <div>
            <label className='mb-1 block text-sm text-gray-600'>
              Account Number
            </label>
            <input
              type='text'
              placeholder='Enter account number'
              value={formData.accountNumber}
              onChange={handleChange('accountNumber')}
              className='w-full rounded-full bg-gray-100 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300'
            />
          </div>

          {/* Account Holder Name */}
          <div>
            <label className='mb-1 block text-sm text-gray-600'>
              Account Holder Name
            </label>
            <input
              type='text'
              placeholder='Enter account holder name'
              value={formData.accountName}
              onChange={handleChange('accountName')}
              className='w-full rounded-full bg-gray-100 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300'
            />
          </div>

          {/* Transfer Amount */}
          <div>
            <label className='mb-1 block text-sm text-gray-600'>
              Transfer Amount
            </label>
            <input
              type='text'
              placeholder='Enter amount'
              value={formData.amount}
              onChange={handleChange('amount')}
              className='w-full rounded-full bg-gray-100 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300'
            />
          </div>

          {/* Save Button */}
          <div className='pt-2'>
            <button
              onClick={handleSave}
              className='rounded-full border border-gray-300 px-8 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-50'
            >
              Save
            </button>
          </div>
        </div>

        {/* Right: QR Code Placeholder */}
        <div className='flex justify-center lg:justify-start'>
          <div className='flex h-64 w-52 items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50'>
            <p className='text-center text-sm text-gray-400'>
              QR Code
              <br />
              will be displayed here
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
