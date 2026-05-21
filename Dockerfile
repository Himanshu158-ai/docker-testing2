# stage 1
FROM node:20-alpine AS client_builder
WORKDIR /app
COPY ./client/package*.json /app
RUN npm install
COPY ./client /app
RUN npm run build

# stage 2
FROM node:20-alpine
WORKDIR /app
COPY ./server/package*.json /app
RUN npm install
COPY ./server /app
EXPOSE 3000
COPY --from=client_builder /app/dist /app/public
CMD ["node", "server.js"]