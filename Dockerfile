# Ambiente de desenvolvimento do portfólio (Next.js com hot reload).
# Uso: docker compose up --build   ->   http://localhost:3000
FROM node:22-slim

WORKDIR /app

ENV NEXT_TELEMETRY_DISABLED=1

# Instala as dependências dentro do container (binários para Linux,
# separados do node_modules do Windows).
COPY package.json package-lock.json ./
RUN npm ci

COPY . .

EXPOSE 3000

# --webpack: o Turbopack não faz polling, então não percebe mudanças em
# pastas do Windows montadas no container. O webpack respeita WATCHPACK_POLLING.
# (Só o ambiente local usa isso; o build da Vercel continua com Turbopack.)
CMD ["npm", "run", "dev", "--", "--hostname", "0.0.0.0", "--webpack"]
