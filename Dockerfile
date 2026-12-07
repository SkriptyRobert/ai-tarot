# Stage 1: Build React + Vite + Tailwind frontend
FROM node:22-alpine AS frontend-builder
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# Stage 2: Minimal production container
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
ENV DATA_FILE=/data/reports.json

COPY package*.json ./
RUN npm install --omit=dev && mkdir -p /data

COPY server/ ./server/
COPY --from=frontend-builder /app/dist ./dist

EXPOSE 3000
VOLUME ["/data"]
CMD ["node", "server/index.js"]
