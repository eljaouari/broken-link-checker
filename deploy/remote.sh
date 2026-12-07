#!/usr/bin/env bash
# Runs on the server (called by deploy.sh). With --https, first obtains a Let's Encrypt certificate.
set -euo pipefail
DOMAIN=broken.link.checker.report
SRC=/tmp/blc-nginx
install -d /var/www/letsencrypt /var/www/broken-links/public
chown -R root:root /var/www/broken-links/public
find /var/www/broken-links/public -type d -exec chmod 755 {} + ; find /var/www/broken-links/public -type f -exec chmod 644 {} +
install -m 644 "$SRC/site.conf" /etc/nginx/snippets/blc-site.conf
# DNS settings used by check.php (see deploy/resolved/blc-dns.conf)
if [ -f "$SRC/blc-dns.conf" ] && ! cmp -s "$SRC/blc-dns.conf" /etc/systemd/resolved.conf.d/blc-dns.conf; then
  install -d /etc/systemd/resolved.conf.d
  install -m 644 "$SRC/blc-dns.conf" /etc/systemd/resolved.conf.d/blc-dns.conf
  systemctl restart systemd-resolved
fi
CERT=/etc/letsencrypt/live/$DOMAIN/fullchain.pem
# Other names that redirect to $DOMAIN (their DNS must point here, without a proxy)
ALIASES="checker.report www.checker.report"
ALIAS_CERT=/etc/letsencrypt/live/checker.report/fullchain.pem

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
if [ "${1:-}" = "--https" ] && [ -f "$CERT" ] && [ ! -f "$ALIAS_CERT" ]; then
  certbot certonly --webroot -w /var/www/letsencrypt --cert-name checker.report $(printf -- '-d %s ' $ALIASES) \
    --agree-tos --register-unsafely-without-email --non-interactive --deploy-hook "systemctl reload nginx" \
    || echo "No certificate for $ALIASES yet (check their DNS)"
fi
if [ -f "$CERT" ] && [ -f "$ALIAS_CERT" ]; then
  install -m 644 "$SRC/redirect.conf" /etc/nginx/sites-available/broken-links-redirect
  ln -sf /etc/nginx/sites-available/broken-links-redirect /etc/nginx/sites-enabled/broken-links-redirect
else
  rm -f /etc/nginx/sites-enabled/broken-links-redirect
fi
rm -f /etc/nginx/sites-enabled/default
ln -sf /etc/nginx/sites-available/broken-links /etc/nginx/sites-enabled/broken-links
nginx -t
systemctl reload nginx
echo "Deployed ($( [ -f "$CERT" ] && echo HTTPS || echo 'HTTP only: run deploy.sh --https once DNS points here' ))"
