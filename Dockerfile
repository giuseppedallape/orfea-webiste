# The site is built here, from the pictures already prepared in images/: nothing to install.
FROM node:24-alpine AS build
WORKDIR /site
COPY build.mjs screens.mjs package.json ./
COPY src src
COPY images images
# The address the site will have, e.g. https://orfea.app. It fills in the canonical address, the
# picture shown when the link is shared, robots.txt and the sitemap. Left out, a stand-in goes
# in its place, and nginx swaps it for whatever address each visit comes to.
ARG SITE_URL=""
RUN SITE_URL="${SITE_URL:-https://address.invalid}" node build.mjs

# nginx without root, listening on 8080.
FROM nginxinc/nginx-unprivileged:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /site/dist /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s CMD wget -qO /dev/null http://127.0.0.1:8080/ || exit 1
