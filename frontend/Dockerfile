# frontend/Dockerfile
# Build aşaması
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci
COPY . .
RUN npm run build

# Runtime: nginx ile statik servis + API reverse proxy
FROM nginx:alpine
COPY --from=build /app/dist/resources/ /usr/share/nginx/html/resources/
COPY --from=build /app/dist/index.html /usr/share/nginx/html/index.html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
