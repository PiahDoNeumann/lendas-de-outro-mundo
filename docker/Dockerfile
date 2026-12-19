# syntax=docker/dockerfile:1.7
# Pato Bragado Studio (fork do Postiz v2.26.4), build pelo Dokploy ou local:
#   docker build -f docker/Dockerfile --build-arg NEXT_PUBLIC_VERSION=v2.26.4-pbs.2 .
# Dokploy: Build Type = Dockerfile, Docker File = docker/Dockerfile, Docker Context Path = .
FROM node:22.23.4-bookworm-slim

ARG NEXT_PUBLIC_VERSION
ENV NEXT_PUBLIC_VERSION=$NEXT_PUBLIC_VERSION \
    TZ=America/Sao_Paulo

RUN apt-get update && apt-get install -y --no-install-recommends \
    g++ \
    make \
    python3-pip \
    bash \
    nginx \
&& rm -rf /var/lib/apt/lists/*

RUN addgroup --system www \
 && adduser --system --ingroup www --home /www --shell /usr/sbin/nologin www \
 && mkdir -p /www \
 && chown -R www:www /www /var/lib/nginx

RUN npm --no-update-notifier --no-fund --global install pnpm@10.6.1 pm2

WORKDIR /app

COPY . /app
COPY var/docker/nginx.conf /etc/nginx/nginx.conf

# Instala, compila e limpa na MESMA camada, senão o que se apaga continua pesando na imagem.
# Remove os binários musl (a imagem é Debian/glibc) e o cache do pnpm dlx do prisma
# (o prisma local de node_modules/.bin é usado na subida, ver prisma-db-push).
RUN --mount=type=cache,target=/root/.local/share/pnpm/store,sharing=locked \
    --mount=type=cache,target=/app/apps/frontend/.next/cache,sharing=locked \
    pnpm install --frozen-lockfile \
 && NODE_OPTIONS="--max-old-space-size=4096" pnpm run build \
 && rm -rf /root/.cache/pnpm/dlx \
    node_modules/@next/swc-linux-x64-musl \
    node_modules/@swc/core-linux-x64-musl \
    node_modules/@img/sharp-linuxmusl-x64 \
    node_modules/@img/sharp-libvips-linuxmusl-x64

COPY docker/healthcheck.sh /usr/local/bin/healthcheck.sh
RUN chmod +x /usr/local/bin/healthcheck.sh

EXPOSE 5000

HEALTHCHECK --interval=30s --timeout=10s --retries=5 --start-period=180s \
    CMD /usr/local/bin/healthcheck.sh

CMD ["sh", "-c", "nginx && pnpm run pm2"]
