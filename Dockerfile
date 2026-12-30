FROM node:22-alpine

WORKDIR /app

COPY package.json ./
COPY bin ./bin

RUN chmod +x /app/bin/realdetector-mcp.mjs

USER node

ENTRYPOINT ["node", "/app/bin/realdetector-mcp.mjs"]
