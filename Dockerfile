# --- 1. Base (Stage 1) ---
FROM node:18-alpine AS base

WORKDIR /app


COPY package*.json ./

# --- 2. Instalação (Stage 2) ---
RUN npm install

# --- 3. Aplicação (Stage 3) ---
COPY . .

EXPOSE 8080

CMD [ "npm", "start" ]