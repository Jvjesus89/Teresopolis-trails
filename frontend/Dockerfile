FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install --legacy-peer-deps

# Debug: Verificar se as dependências web estão presentes
RUN ls -d node_modules/react-dom || echo "react-dom MISSING"
RUN ls -d node_modules/react-native-web || echo "react-native-web MISSING"

COPY . .

# Debug: Verificar app.json
RUN cat app.json
# Inicia o Expo limpando o cache e rodando o bundler Metro na porta padrão 8081 para a web
CMD ["npx", "expo", "start", "--web", "--port", "8081"]
