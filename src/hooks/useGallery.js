import { useMemo } from 'react'; //ghi nhớ để khỏi render lại ảnh nếu không có thay đổi

export default function useGallery(images = []) {
  return useMemo(() => {
    if (images.length <= 5) {
      //hiển thị <=5 ảnh
      return {
        displayImages: images,
        extraCount: 0,
      };
    }
    return {
      //hiển thị 5 ảnh + extra
      displayImages: images.slice(0, 5),
      extraCount: images.length - 5,
    };
  }, [images]);
}
