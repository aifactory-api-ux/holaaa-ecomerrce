FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN chmod +x start.sh || true

EXPOSE 24000

CMD ["npm", "start"]