FROM node:20-bookworm
WORKDIR /app
COPY package.json ./
RUN npm install && npx playwright install --with-deps chromium firefox webkit
COPY . .
CMD ["npx", "playwright", "test"]
