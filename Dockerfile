# 多阶段构建 - 构建阶段
FROM docker.1panel.live/library/node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build --emptyOutDir

# 运行阶段 - 使用 serve 提供静态文件服务
FROM docker.1panel.live/library/node:20-alpine
RUN npm install -g serve
COPY --from=builder /app/dist /app/dist
WORKDIR /app/dist
EXPOSE 3000
CMD ["serve", "-s", ".", "-l", "3000"]
