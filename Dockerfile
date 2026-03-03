# Sử dụng Node.js làm môi trường chạy
FROM node:20-alpine

# Cài đặt thư viện 'serve' toàn cục để chạy static files
RUN npm install -g serve

WORKDIR /app

# Copy các file quản lý thư viện trước để tối ưu cache
COPY package*.json ./
RUN npm install

# Copy toàn bộ code và build ứng dụng
COPY . .
RUN npm run build

EXPOSE 666

# Chạy ứng dụng từ thư mục build (thường là 'dist' nếu dùng Vite, hoặc 'build' nếu dùng CRA)
# Lệnh 'serve -s dist' giúp handle Single Page Application (SPA)
CMD ["serve", "-s", "dist", "-l", "666"]