FROM node:22-alpine
WORKDIR /app
COPY mcp/package.json ./
RUN npm install --omit=dev --ignore-scripts
COPY mcp/src ./src
CMD ["node", "src/index.js"]
