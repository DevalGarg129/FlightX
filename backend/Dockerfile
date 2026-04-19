FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install --only=production

#copy rest of the code
COPY . .

ENV NODE_ENV=production

EXPOSE 5000

CMD ["node", "src/server.js"]
