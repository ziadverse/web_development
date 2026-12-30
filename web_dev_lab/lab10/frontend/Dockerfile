FROM node:22-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG VITE_API_URL
RUN npm run build
ENV PORT=3000
CMD ["sh", "-c", "npx serve -s dist -l $PORT"]
