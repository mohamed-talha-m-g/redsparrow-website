# ---- build the React site ----
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# ---- serve it with nginx, as a non-root user (uid 101) on port 8080 ----
# Plain Alpine with Alpine's own nginx package, so "apk upgrade" pulls in nginx security fixes
# as soon as Alpine releases them (the official nginx image pins its nginx version).
FROM alpine:3.24
RUN apk upgrade --no-cache \
 && apk add --no-cache nginx \
 && rm -rf /etc/nginx/http.d /etc/nginx/conf.d \
 && mkdir -p /etc/nginx/conf.d /usr/share/nginx/html
COPY nginx-main.conf /etc/nginx/nginx.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/ /usr/share/nginx/html/
# ECS mounts a fresh /tmp (the root filesystem is read-only). Fargate makes a mounted folder
# root-owned 0755 unless the image declares it as a VOLUME, in which case it copies the image's
# owner and permissions - so give /tmp to the nginx user (101) and declare it.
RUN chown 101:101 /tmp && chmod 1777 /tmp
VOLUME ["/tmp"]
USER 101
EXPOSE 8080
CMD ["nginx", "-e", "/dev/stderr", "-g", "daemon off;"]
