import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import PayFundFeeQR from '../../../components/fund/PayFundFeeQR';
import { fundService } from '../../../services/fundService';

export default function FundFeeQR() {
  const [bankInfo, setBankInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { clubId } = useParams();
  useEffect(() => {
    if (!clubId) {
      setError('Không tìm thấy Club ID.');
      setLoading(false);
      return;
    }

    const loadBankInfo = async () => {
      try {
        setLoading(true);
        const data = await fundService.fetchBankInfo(clubId);
        setBankInfo(data);
      } catch (err) {
        console.error('Lỗi khi lấy thông tin ngân hàng:', err);
        setError('Không thể tải thông tin ngân hàng. Vui lòng thử lại.');
      } finally {
        setLoading(false);
      }
    };

    loadBankInfo();
  }, []); // [] đảm bảo API chỉ được gọi 1 lần sau khi render đầu tiên

  if (loading) {
    return <div>Đang tải thông tin ngân hàng...</div>;
  }

  if (error) {
    return <div>Lỗi: {error}</div>;
  }
  return (
    <div>
      <PayFundFeeQR paymentData={bankInfo}></PayFundFeeQR>
    </div>
  );
}
