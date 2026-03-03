import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import BackButton from '../../../components/common/Frame/AttachedItem/BackButton';
import { fundService } from '../../../services/fundService';

export default function FundBankInfoEdit() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    bankName: '',
    bankCode: '',
    accountNumber: '',
    accountName: '',
    amount: '',
  });

  const [banks, setBanks] = useState([]);
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [filteredBanks, setFilteredBanks] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const fetchBanks = async () => {
      try {
        const res = await fetch('https://qr.sepay.vn/banks.json');
        const data = await res.json();
        const bankList = Array.isArray(data.data) ? data.data : data;
        setBanks(bankList);
      } catch (err) {
        console.error('Failed to load banks:', err);
      }
    };
    fetchBanks();
  }, []);

  useEffect(() => {
    if (!formData.accountNumber || !formData.amount || !formData.bankCode)
      return;

    const amount = formData.amount.replace(/\D/g, '');

    const url = `https://qr.sepay.vn/img?acc=${formData.accountNumber}&bank=${formData.bankCode}&amount=${amount}&template=compact&download=false`;
    setQrCodeUrl(url);
  }, [formData]);

  useEffect(() => {
    const loadBankInfo = async () => {
      try {
        const data = await fundService.fetchBankInfo(id);
        setFormData({
          bankName: data.bank || '',
          bankCode: data.bankCode || '',
          accountNumber: data.accountNumber || '',
          accountName: data.accountName || '',
          amount: data.money ? String(data.money) : '',
        });
      } catch (err) {
        console.error('Failed to load bank info:', err);
      }
    };
    loadBankInfo();
  }, [id]);

  const handleChange = field => e => {
    const value = e.target.value;
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));

    if (field === 'bankName') {
      if (value.length > 0) {
        const filtered = banks.filter(
          b =>
            b.name.toLowerCase().includes(value.toLowerCase()) ||
            b.short_name.toLowerCase().includes(value.toLowerCase())
        );
        setFilteredBanks(filtered);
        setShowDropdown(true);
      } else {
        setShowDropdown(false);
      }
    }
  };

  const handleSelectBank = bank => {
    setFormData(prev => ({
      ...prev,
      bankName: bank.short_name || bank.name,
      bankCode: bank.bin,
    }));
    setShowDropdown(false);
  };

  const handleSave = async () => {
    try {
      await fundService.updateBankInfo(id, {
        bank: formData.bankName,
        bankCode: formData.bankCode,
        accountNumber: formData.accountNumber,
        accountName: formData.accountName,
        money: Number(formData.amount.replace(/\D/g, '')),
      });
      navigate(`/club/fund/QR/${id}`);
    } catch (err) {
      console.error('Error saving bank info:', err.response || err);
      alert(
        err.response?.data?.message ||
          'Unable to save bank info. Please try again.'
      );
    }
  };

  return (
    <div className='p-4 sm:p-6'>
      <BackButton />
      <h1 className='mb-6 text-xl font-semibold text-gray-800'>
        Club Fund Transfer Information
      </h1>

      <div className='flex flex-col gap-8 lg:flex-row lg:items-start'>
        <div className='max-w-md flex-1 space-y-4'>
          {/* Bank Name with dropdown */}
          <div className='relative'>
            <label className='mb-1 block text-sm text-gray-600'>Bank</label>
            <input
              type='text'
              placeholder='Enter bank name'
              value={formData.bankName}
              onChange={handleChange('bankName')}
              onFocus={() => {
                if (formData.bankName.length > 0) setShowDropdown(true);
              }}
              className='w-full rounded-full bg-gray-100 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300'
            />
            {showDropdown && filteredBanks.length > 0 && (
              <ul className='absolute z-10 mt-1 max-h-40 w-full overflow-y-auto rounded-md border border-gray-200 bg-white shadow'>
                {filteredBanks.map(bank => (
                  <li
                    key={bank.code}
                    onClick={() => handleSelectBank(bank)}
                    className='cursor-pointer px-4 py-2 hover:bg-gray-100'
                  >
                    {bank.name} ({bank.short_name})
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Account Number */}
          <div>
            <label className='mb-1 block text-sm text-gray-600'>Account</label>
            <input
              type='number'
              placeholder='Enter recipient account number'
              value={formData.accountNumber}
              onChange={handleChange('accountNumber')}
              className='w-full rounded-full bg-gray-100 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300'
            />
          </div>

          {/* Full Name */}
          <div>
            <label className='mb-1 block text-sm text-gray-600'>
              Full Name
            </label>
            <input
              type='text'
              placeholder='Enter account holder name'
              value={formData.accountName}
              onChange={e =>
                setFormData(prev => ({
                  ...prev,
                  accountName: e.target.value.toUpperCase(),
                }))
              }
              className='w-full rounded-full bg-gray-100 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300'
            />
          </div>

          {/* Amount */}
          <div>
            <label className='mb-1 block text-sm text-gray-600'>Amount</label>
            <input
              type='number'
              placeholder='Enter amount to transfer'
              value={formData.amount}
              min={10000}
              onChange={handleChange('amount')}
              className='w-full rounded-full bg-gray-100 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300'
            />
          </div>
        </div>

        {/* QR Code */}
        <div className='flex flex-1 flex-col items-center self-center'>
          <div className='flex h-72 w-72 items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50'>
            {qrCodeUrl ? (
              <img
                src={qrCodeUrl}
                alt='QR Code'
                className='h-full w-full rounded-lg shadow-md'
              />
            ) : (
              <p className='text-center text-sm text-gray-400'>
                QR Code <br /> will be displayed here
              </p>
            )}
          </div>
          <div className='justify-start pt-6'>
            <button
              onClick={handleSave}
              className='text-md rounded-full border border-orange-500 px-8 py-2 font-bold text-orange-600 transition-colors hover:bg-orange-400 hover:text-white'
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
