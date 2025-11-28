import { Download } from 'lucide-react';
import { forwardRef, useCallback, useEffect, useRef, useState } from 'react';

export default forwardRef(function SignaturePad(
  { onSignatureChange, onSuccessMessage },
  ref // Ref này được truyền từ component cha (CreateClub)
) {
  const signatureCanvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [signatureAvailable, setSignatureAvailable] = useState(false);

  // Khởi tạo Canvas (chỉ chạy một lần sau render đầu tiên)
  useEffect(() => {
    const canvas = signatureCanvasRef.current;
    if (canvas) {
      // Đảm bảo canvas có kích thước phù hợp với container
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      const ctx = canvas.getContext('2d');
      ctx.strokeStyle = '#333333'; // Màu nét vẽ
      ctx.lineWidth = 2; // Độ dày nét vẽ
      ctx.lineCap = 'round';
    }
  }, []);

  // Lấy tọa độ tương đối trên Canvas (hỗ trợ cả mouse và touch)
  const getCanvasCoordinates = (canvas, e) => {
    const rect = canvas.getBoundingClientRect();
    let clientX, clientY;

    if (e.touches && e.touches.length > 0) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  // Bắt đầu vẽ
  const startDrawing = useCallback(
    e => {
      const canvas = signatureCanvasRef.current;
      const ctx = canvas.getContext('2d');
      ctx.beginPath();
      const { x, y } = getCanvasCoordinates(canvas, e);
      ctx.moveTo(x, y);
      setIsDrawing(true);
      setSignatureAvailable(true);
      onSignatureChange(true); // Báo hiệu đã có chữ ký
      e.preventDefault();
    },
    [onSignatureChange]
  );

  // Đang vẽ
  const draw = useCallback(
    e => {
      if (!isDrawing) return;
      const canvas = signatureCanvasRef.current;
      const ctx = canvas.getContext('2d');
      const { x, y } = getCanvasCoordinates(canvas, e);
      ctx.lineTo(x, y);
      ctx.stroke();
      e.preventDefault();
    },
    [isDrawing]
  );

  // Kết thúc vẽ
  const stopDrawing = useCallback(() => {
    setIsDrawing(false);
    const canvas = signatureCanvasRef.current;
    canvas.getContext('2d').closePath();
  }, []);

  // Xóa chữ ký
  const clearSignature = useCallback(() => {
    const canvas = signatureCanvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setSignatureAvailable(false);
    onSignatureChange(false); // Báo hiệu đã xóa chữ ký
  }, [onSignatureChange]);

  // Tải chữ ký xuống dưới dạng PNG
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
    } else {
      onSuccessMessage('Vui lòng ký trước khi tải xuống!');
    }
  }, [signatureAvailable, onSuccessMessage]);

  return (
    <div className='space-y-3 border-t pt-4'>
      <h3 className='text-lg font-semibold text-gray-700'>
        Chữ ký xác nhận Trưởng CLB
      </h3>
      <div className='rounded-lg border-2 border-dashed border-gray-300 bg-white p-1 shadow-inner'>
        <canvas
          ref={signatureCanvasRef}
          className='w-full'
          style={{ height: '150px', touchAction: 'none' }}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
        />
      </div>
      <p className='text-xs text-gray-500'>
        Sử dụng chuột hoặc ngón tay để ký vào ô trên.
      </p>

      <div className='flex space-x-4'>
        {/* Nút Xóa */}
        <button
          type='button'
          onClick={clearSignature}
          disabled={!signatureAvailable}
          className='flex items-center rounded-md border border-red-500 px-4 py-2 text-sm font-medium text-red-500 transition-colors hover:bg-red-50 disabled:border-gray-300 disabled:text-gray-400'
        >
          Xóa Chữ Ký
        </button>
        {/* NÚT Tải xuống PNG */}
        <button
          type='button'
          onClick={downloadSignature}
          disabled={!signatureAvailable}
          className='flex items-center rounded-md bg-green-500 px-4 py-2 text-sm font-medium text-white shadow-md transition-colors hover:bg-green-600 disabled:bg-gray-400'
        >
          <Download size={18} className='mr-2' />
          Tải xuống (PNG)
        </button>
      </div>
    </div>
  );
});
