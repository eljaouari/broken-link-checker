#!/usr/bin/env bash
# Runs on the server (called by deploy.sh). With --https, first obtains a Let's Encrypt certificate.
set -euo pipefail
DOMAIN=broken.link.checker.report
SRC=/tmp/blc-nginx
install -d /var/www/letsencrypt /var/www/broken-links/public
chown -R root:root /var/www/broken-links/public
find /var/www/broken-links/public -type d -exec chmod 755 {} + ; find /var/www/broken-links/public -type f -exec chmod 644 {} +
install -m 644 "$SRC/site.conf" /etc/nginx/snippets/blc-site.conf
CERT=/etc/letsencrypt/live/$DOMAIN/fullchain.pem

if [ "${1:-}" = "--https" ] && [ ! -f "$CERT" ]; then
  command -v certbot >/dev/null || DEBIAN_FRONTEND=noninteractive apt-get install -y -qq certbot >/dev/null
  certbot certonly --webroot -w /var/www/letsencrypt -d "$DOMAIN" --agree-tos --register-unsafely-without-email \
    --non-interactive --deploy-hook "systemctl reload nginx"
fi

if [ -f "$CERT" ]; then
  install -m 644 "$SRC/headers-https.conf" /etc/nginx/snippets/blc-headers.conf
  install -m 644 "$SRC/https.conf" /etc/nginx/sites-available/broken-links
else
  install -m 644 "$SRC/headers.conf" /etc/nginx/snippets/blc-headers.conf
  install -m 644 "$SRC/http.conf" /etc/nginx/sites-available/broken-links
fi
rm -f /etc/nginx/sites-enabled/default
ln -sf /etc/nginx/sites-available/broken-links /etc/nginx/sites-enabled/broken-links
nginx -t
systemctl reload nginx
echo "Deployed ($( [ -f "$CERT" ] && echo HTTPS || echo 'HTTP only: run deploy.sh --https once DNS points here' ))"
