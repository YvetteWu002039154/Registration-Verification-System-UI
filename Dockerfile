FROM node:20-alpine

WORKDIR /app

# install deps
COPY package*.json ./
RUN npm ci --silent

# copy source
COPY . .

ENV HOST=0.0.0.0
ENV IN_DOCKER=1
EXPOSE 3000 5173

# start both Express and Vite (dev) and bind vite to 0.0.0.0
CMD ["sh", "-c", "node server/index.cjs & npm run dev -- --host 0.0.0.0 & wait -n"]