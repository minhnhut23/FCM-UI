FROM node:20-alpine AS build-stage
WORKDIR /app

RUN npm install -g pnpm

COPY package.json pnpm-lock.yam[l] ./

RUN pnpm install --no-frozen-lockfile

COPY . .

RUN ls node_modules/.bin/vite && pnpm build

FROM nginx:stable-alpine
COPY --from=build-stage /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]