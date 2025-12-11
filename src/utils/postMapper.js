export const mapApiToPostProps = apiPost => {
  // --- Logic Xử lý Owner (Giữ nguyên logic tạm thời của bạn) ---

  // Bạn có thể tùy chỉnh logic gán title/role/img dựa trên userId/clubId
  const postOwner = apiPost.clubId
    ? // Nếu có clubId, giả định đây là bài đăng của CLB
      { title: 'Tên CLB (Cần Fetch)', role: 'CLB', img: 'URL_ANH_CLB_DEFAULT' }
    : // Nếu không có clubId (và có userId), giả định là bài đăng của người dùng
      apiPost.userId
      ? {
          title: 'Tên Người dùng (Cần Fetch)',
          role: 'Thành viên',
          img: 'URL_ANH_USER_DEFAULT',
        }
      : // Trường hợp không có cả userId và clubId (ít xảy ra)
        {
          title: 'Không rõ nguồn',
          role: 'Khách',
          img: 'https://i.pravatar.cc/48',
        };

  // --- Ánh xạ dữ liệu ---
  return {
    id: apiPost.postId,
    // Tên hiển thị (Tạm thời là tên Owner + ID cho dễ debug)
    title: `${postOwner.title} - ${apiPost.userId || apiPost.clubId || apiPost.postId.substring(0, 8)}`,
    role: postOwner.role,
    // Sử dụng ảnh default nếu chưa fetch được (hoặc ảnh placeholder)
    img:
      postOwner.img === 'URL_ANH_CLB_DEFAULT' ||
      postOwner.img === 'URL_ANH_USER_DEFAULT'
        ? 'https://i.pravatar.cc/48'
        : postOwner.img,
    description: apiPost.content || '',
    images: apiPost.imagesUrl || [],
    createdAt: apiPost.createdAt, // Thời gian tạo
  };
};

// Bạn cũng có thể thêm hàm format date vào đây nếu muốn
export const formatDate = dateString => {
  if (!dateString) return 'dd/mm/YY';
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  } catch (e) {
    return 'dd/mm/YY';
  }
};
