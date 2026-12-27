# -------- Stage 1: Build the React app --------
FROM node:22-alpine AS builder

WORKDIR /app

# Copy dependency manifests first for better Docker layer caching
COPY package.json package-lock.json* ./
RUN npm ci

# Copy application source and build static bundle into /app/dist
COPY . .
RUN npm run build

# -------- Stage 2: Serve with Nginx --------
FROM nginx:stable-alpine-slim AS production

# Remove default Nginx site config and add custom SPA config
RUN rm -f /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy only the production build output from Stage 1
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://localhost/health || exit 1

CMD ["nginx", "-g", "daemon off;"]
