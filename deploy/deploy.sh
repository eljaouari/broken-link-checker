#!/usr/bin/env bash
# Build, test and deploy to the server.
#   DEPLOY_HOST=root@203.0.113.10 ./deploy/deploy.sh           # deploy
#   DEPLOY_HOST=root@203.0.113.10 ./deploy/deploy.sh --https   # also obtain the HTTPS certificate (DNS must point to the server)
# The server needs Nginx and PHP-FPM 8.3 with the curl and mbstring extensions.
# DEPLOY_SSH overrides the ssh command (default: ssh), e.g. DEPLOY_SSH="ssh -i ~/.ssh/mykey".
set -euo pipefail
HOST=${DEPLOY_HOST:?Set DEPLOY_HOST, for example root@203.0.113.10}
SSH=${DEPLOY_SSH:-ssh}
cd "$(dirname "$0")/.."
npm test
rsync -az --delete -e "$SSH" dist/ "$HOST:/var/www/broken-links/public/"
rsync -az -e "$SSH" deploy/nginx/ "$HOST:/tmp/blc-nginx/"
rsync -az -e "$SSH" deploy/resolved/blc-dns.conf "$HOST:/tmp/blc-nginx/"
$SSH "$HOST" 'bash -s' -- "${1:-}" < deploy/remote.sh
