import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';

export default function FundBankInfoEdit() {
  const navigate = useNavigate();
  const { id: clubId } = useParams();

  const [formData, setFormData] = useState({
    bankName: '',
    accountNumber: '',
    accountName: '',
    amount: '',
  });

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const handleSave = () => {
    // TODO: Gọi API fundService. updateBankInfo(clubId, formData)
    console. log('Saving bank info:', formData);
  };

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div className="p-4 sm:p-6">
      {/* Back button */}
      <button
        onClick={handleBack}
        className="mb-4 flex items-center gap-1 text-sm text-blue-600 hover:underline"
      >
        <ArrowLeft size={16} />
        <span>Back to CLB</span>
      </button>

      {/* Title */}
      <h1 className="mb-6 text-xl font-semibold text-gray-800">
        Thông tin chuyển khoản quỹ &lt;Tên CLB&gt;
      </h1>

      {/* Main Content */}
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        {/* Left: Form */}
        <div className="flex-1 max-w-md space-y-4">
          {/* Ngân hàng */}
          <div>
            <label className="mb-1 block text-sm text-gray-600">
              Ngân hàng
            </label>
            <input
              type="text"
              placeholder="Nhập tên ngân hàng"
              value={formData.bankName}
              onChange={handleChange('bankName')}
              className="w-full rounded-full bg-gray-100 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>

          {/* Số tài khoản thụ hưởng */}
          <div>
            <label className="mb-1 block text-sm text-gray-600">
              Số tài khoản thụ hưởng
            </label>
            <input
              type="text"
              placeholder="Nhập số tài khoản"
              value={formData.accountNumber}
              onChange={handleChange('accountNumber')}
              className="w-full rounded-full bg-gray-100 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>

          {/* Tên chủ tài khoản */}
          <div>
            <label className="mb-1 block text-sm text-gray-600">
              Tên chủ tài khoản
            </label>
            <input
              type="text"
              placeholder="Nhập tên chủ tài khoản"
              value={formData.accountName}
              onChange={handleChange('accountName')}
              className="w-full rounded-full bg-gray-100 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>

          {/* Số tiền chuyển khoản */}
          <div>
            <label className="mb-1 block text-sm text-gray-600">
              Số tiền chuyển khoản
            </label>
            <input
              type="text"
              placeholder="Nhập số tiền"
              value={formData. amount}
              onChange={handleChange('amount')}
              className="w-full rounded-full bg-gray-100 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>

          {/* Save Button */}
          <div className="pt-2">
            <button
              onClick={handleSave}
              className="rounded-full border border-gray-300 px-8 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-50"
            >
              Lưu
            </button>
          </div>
        </div>

        {/* Right: QR Code Placeholder */}
        <div className="flex justify-center lg:justify-start">
          <div className="flex h-64 w-52 items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50">
            <p className="text-center text-sm text-gray-400">
              QR Code
              <br />
              sẽ hiển thị ở đây
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}