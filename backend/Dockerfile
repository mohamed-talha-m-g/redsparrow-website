# ---- dependencies (production only) ----
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
# AWS RDS certificate bundle, so the API can verify the database's TLS certificate.
# The build stops here if the download fails or the file holds no certificates.
RUN mkdir -p /app/certs \
 && wget -q -O /app/certs/rds-global-bundle.pem https://truststore.pki.rds.amazonaws.com/global/global-bundle.pem \
 && grep -c "BEGIN CERTIFICATE" /app/certs/rds-global-bundle.pem

# ---- runtime ----
FROM node:22-alpine
# Install the latest Alpine security fixes, and remove npm, yarn and corepack:
# the API starts with plain "node", so these package managers (and the old
# libraries bundled inside them) only add attack surface and scan findings.
RUN apk upgrade --no-cache \
 && rm -rf /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/corepack \
           /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack \
           /usr/local/bin/yarn /usr/local/bin/yarnpkg /opt/yarn-*
ENV NODE_ENV=production PORT=8080 DB_CA_PATH=/app/certs/rds-global-bundle.pem
WORKDIR /app

COPY --from=deps --chmod=444 /app/certs/rds-global-bundle.pem /app/certs/rds-global-bundle.pem
COPY --from=deps /app/node_modules ./node_modules
COPY package.json ./
COPY src ./src

# Run as the unprivileged "node" user (uid 1000), never root.
USER 1000:1000
EXPOSE 8080
CMD ["node", "src/server.js"]
