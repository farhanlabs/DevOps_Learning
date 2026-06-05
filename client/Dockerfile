# Stage 1: React build karne ke liye
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Production me serve karne ke liye Nginx
FROM nginx:alpine
# Vite ka default output dist folder hota hai, use Nginx me copy karenge
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]