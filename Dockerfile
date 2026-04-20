FROM node:24

WORKDIR /app

# Instalar chromium UNA sola vez
RUN apt-get update && apt-get install -y chromium

# Variables necesarias para puppeteer
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium

COPY package*.json ./
RUN npm install

COPY . .

CMD ["npm", "start"]