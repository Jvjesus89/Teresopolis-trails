FROM node:20-alpine

WORKDIR /app

RUN apk add --no-cache openssl

# Copia dependências primeiro para cache do Docker
COPY package*.json ./

RUN npm install

# Copia o restante do código
COPY . .

# Comando default (sobrescrito no docker-compose.yml para dev)
CMD ["npm", "run", "dev"]
