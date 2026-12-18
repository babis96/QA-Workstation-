FROM node:20-bookworm
WORKDIR /app
COPY package.json ./
RUN npm install && npx playwright install --with-deps chromium
COPY . .
CMD ["npx", "playwright", "test"]
