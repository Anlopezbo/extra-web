FROM node:22-alpine

WORKDIR /app

ENV NEXT_TELEMETRY_DISABLED=1
ENV WATCHPACK_POLLING=true

COPY package.json package-lock.json ./

EXPOSE 3000

CMD ["sh", "-c", "npm ci && npm run dev -- --hostname 0.0.0.0"]