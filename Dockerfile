FROM node:22-alpine

RUN npm install -g 3dp-agent-mcp@0.1.0

CMD ["3dp-agent-mcp"]

