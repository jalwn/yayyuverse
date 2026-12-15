set shell := ["bash", "-euo", "pipefail", "-c"]

# Local development

db-up:
    docker compose up -d postgres

db-down:
    docker compose down

db-logs:
    docker compose logs -f postgres

cms:
    cd cms && ASPNETCORE_ENVIRONMENT=Development ASPNETCORE_URLS=http://localhost:5050 dotnet run --no-launch-profile

blog:
    cd blog && bun run dev

check:
    cd blog && npx nuxi typecheck && bun run build

# Production (run on the server, or from local via deploy/backup/ssh)

prod-build:
    docker compose -f docker-compose.production.yml build

prod-up:
    docker compose -f docker-compose.production.yml up -d --remove-orphans

prod-down:
    docker compose -f docker-compose.production.yml down

prod-restart:
    docker compose -f docker-compose.production.yml restart

prod-logs:
    docker compose -f docker-compose.production.yml logs -f --tail=100

prod-deploy:
    ./deploy/deploy.sh

prod-backup:
    ./deploy/backup.sh

# Local shortcuts over SSH

deploy:
    ssh hostinger-yayyu 'cd /opt/yayyuverse && just prod-deploy'

backup:
    ssh hostinger-yayyu 'cd /opt/yayyuverse && just prod-backup'

ssh:
    ssh hostinger-yayyu
