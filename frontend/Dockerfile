# ---- build the React site ----
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# ---- serve it with nginx, as a non-root user (uid 101) on port 8080 ----
FROM nginxinc/nginx-unprivileged:stable-alpine
# Install the latest Alpine security fixes (nginx, musl, busybox, ...) so the Trivy scan passes.
USER root
RUN apk upgrade --no-cache
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/ /usr/share/nginx/html/
USER 101
EXPOSE 8080
