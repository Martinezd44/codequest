import type { Topic } from '../../types';
import { cloudDevopsExtraLessons } from './cloud-devops-expanded';

export const cloudDevopsTopic: Topic = {
  id: 'cloud-devops',
  title: 'Cloud & DevOps',
  description: 'Docker, Kubernetes, Linux, CI/CD, and cloud fundamentals — the infrastructure skills every modern engineer needs.',
  icon: '☁️',
  color: 'bg-sky-500/10',
  textColor: 'text-sky-400',
  borderColor: 'border-sky-500/30',
  difficulty: 'Intermediate',
  tags: ['Docker', 'Kubernetes', 'Linux', 'CI/CD', 'AWS', 'DevOps', 'Terraform', 'Observability', 'Networking', 'Reliability'],
  lessons: [
    {
      id: 'devops-docker',
      title: 'Docker & Containers',
      duration: '50 min',
      sections: [
        {
          type: 'text',
          content: 'Docker solves the classic "it works on my machine" problem. Containers package your app and all its dependencies (runtime, libraries, config) into an isolated unit that runs identically anywhere — dev laptop, CI server, or production cloud. Containers are NOT virtual machines: they share the host OS kernel, making them lightweight and fast to start (milliseconds vs minutes).',
        },
        {
          type: 'code',
          language: 'dockerfile',
          title: 'Writing a Production-Ready Dockerfile',
          content: `# ── Stage 1: Build ─────────────────────────────────
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files first (layer caching — only reinstalls when deps change)
COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

# ── Stage 2: Production image ───────────────────────
FROM node:20-alpine AS production

# Security: run as non-root user
RUN addgroup -g 1001 -S nodejs && adduser -S nextjs -u 1001

WORKDIR /app

# Copy only what's needed from builder
COPY --from=builder --chown=nextjs:nodejs /app/.next ./.next
COPY --from=builder --chown=nextjs:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=nextjs:nodejs /app/package.json ./

USER nextjs  # never run as root in production

EXPOSE 3000

ENV NODE_ENV=production
ENV PORT=3000

HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \\
  CMD wget -qO- http://localhost:3000/api/health || exit 1

CMD ["node", "server.js"]`,
        },
        {
          type: 'code',
          language: 'yaml',
          title: 'Docker Compose — Multi-Container Apps',
          content: `# docker-compose.yml
version: '3.9'

services:
  # Web application
  app:
    build: .
    ports:
      - "3000:3000"         # host:container
    environment:
      - DATABASE_URL=postgres://postgres:password@db:5432/myapp
      - REDIS_URL=redis://cache:6379
    depends_on:
      db:
        condition: service_healthy
      cache:
        condition: service_started
    volumes:
      - ./uploads:/app/uploads  # persist uploaded files
    restart: unless-stopped

  # PostgreSQL database
  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: myapp
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: password
    volumes:
      - pgdata:/var/lib/postgresql/data  # named volume
      - ./init.sql:/docker-entrypoint-initdb.d/init.sql
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 10s
      timeout: 5s
      retries: 5

  # Redis cache
  cache:
    image: redis:7-alpine
    command: redis-server --appendonly yes
    volumes:
      - redisdata:/data

  # Nginx reverse proxy
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
      - ./certs:/etc/nginx/certs:ro
    depends_on:
      - app

volumes:
  pgdata:
  redisdata:`,
        },
        {
          type: 'code',
          language: 'bash',
          title: 'Essential Docker Commands',
          content: `# Build image
docker build -t myapp:1.0 .
docker build -t myapp:latest --no-cache .  # force fresh build

# Run containers
docker run -d -p 3000:3000 --name myapp myapp:latest
docker run -it ubuntu bash              # interactive shell
docker run --rm myapp:latest npm test   # run and delete on exit

# Inspect running containers
docker ps                    # list running containers
docker ps -a                 # including stopped
docker logs myapp -f         # follow logs
docker exec -it myapp bash   # shell into running container
docker stats                 # live CPU/memory usage

# Images
docker images               # list images
docker pull redis:alpine    # pull from Docker Hub
docker push myrepo/myapp    # push to registry
docker image prune          # remove dangling images

# Compose
docker compose up -d                    # start all services (detached)
docker compose up --build               # rebuild then start
docker compose down                     # stop and remove containers
docker compose down -v                  # also remove volumes
docker compose logs app -f              # follow specific service logs
docker compose exec db psql -U postgres # run command in service`,
        },
        {
          type: 'tip',
          title: 'Docker Best Practices',
          content: 'Always use multi-stage builds to keep production images small. Never run as root. Use .dockerignore to exclude node_modules and .git. Pin image versions (postgres:16.2, not postgres:latest) for reproducibility. One process per container — use Compose for multi-process apps.',
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'Container: isolated process + filesystem. Shares host OS kernel. Starts in milliseconds. NOT a VM.',
            'Image: immutable snapshot. Layers are cached — copy package.json before source code for fast rebuilds.',
            'Multi-stage builds: build in one stage, copy artifacts to small production image. Reduces final image size dramatically.',
            'Docker Compose: define multi-container apps as YAML. Single command to start full stack.',
            'NEVER put secrets in Dockerfiles or images. Use environment variables or Docker secrets.',
          ],
        },
      ],
      exercises: [
        {
          id: 'devops-dockerfile-order',
          title: 'Optimize Dockerfile Layer Order',
          description: 'Given an array of Dockerfile instructions, return them in the optimal order to maximize build cache usage. Rule: less-frequently-changing instructions should come first.',
          type: 'coding',
          starterCode: `function optimizeDockerfile(instructions) {
  // Sort instructions by cache-friendliness (least changing first)
  // Priority order: FROM, ENV/ARG, COPY package files, RUN install, COPY source, CMD
  const priority = {
    'FROM': 0,
    'ENV': 1,
    'ARG': 1,
    'COPY_DEPS': 2,  // COPY package*.json
    'RUN_INSTALL': 3, // RUN npm ci
    'COPY_SRC': 4,   // COPY . .
    'RUN_BUILD': 5,  // RUN npm build
    'EXPOSE': 6,
    'CMD': 7,
  };
  return instructions.sort((a, b) => (priority[a] ?? 5) - (priority[b] ?? 5));
}`,
          testCases: [
            {
              input: [['CMD', 'COPY_SRC', 'FROM', 'RUN_INSTALL', 'COPY_DEPS']],
              expected: ['FROM', 'COPY_DEPS', 'RUN_INSTALL', 'COPY_SRC', 'CMD'],
            },
          ],
          hints: [
            'Instructions that change rarely (FROM, ENV) should come first',
            'package.json changes less often than source code — copy it before copying all source',
            'CMD always goes last',
          ],
        },
      ],
      quiz: [
        {
          question: 'Why should you copy package.json before copying all source code in a Dockerfile?',
          options: [
            'Because package.json must be read before JavaScript files',
            'To use Docker layer caching — npm install only re-runs when package.json changes',
            'Because Docker processes files alphabetically',
            'To ensure correct file permissions',
          ],
          correct: 1,
          explanation: 'Docker caches each layer. If you COPY . . first, every source change invalidates the cache including npm install (slow!). By copying package.json first and running npm install, that layer is only rebuilt when dependencies change.',
        },
        {
          type: 'fill_blank',
          question: 'The command to start all services defined in docker-compose.yml in the background is: docker compose [BLANK] [BLANK]',
          blanks: ['up', '-d'],
          explanation: '"up" starts the services, "-d" means detached (background). Without -d, logs stream to your terminal and stopping the terminal stops containers. Use "docker compose down" to stop.',
        },
      ],
    },
    {
      id: 'devops-linux',
      title: 'Linux for Engineers',
      duration: '45 min',
      sections: [
        {
          type: 'text',
          content: 'Linux runs ~96% of the world\'s servers. As a software engineer, you will SSH into Linux servers, debug production issues, write shell scripts, and configure services. This lesson covers the essential Linux skills every engineer must know.',
        },
        {
          type: 'code',
          language: 'bash',
          title: 'Process Management & System Monitoring',
          content: `# ── PROCESS MANAGEMENT ──────────────────────────────
ps aux               # list all processes
ps aux | grep node   # find node processes
pgrep -f "node app"  # get PID of matching processes
kill -15 1234        # SIGTERM: graceful shutdown
kill -9 1234         # SIGKILL: force kill (last resort)
killall node         # kill all node processes

# Background jobs
node server.js &     # run in background
nohup node server.js > app.log 2>&1 &  # survive terminal close
jobs                 # list background jobs
fg 1                 # bring job 1 to foreground

# systemd — service management (production standard)
systemctl start myapp      # start service
systemctl stop myapp       # stop service
systemctl restart myapp    # restart
systemctl enable myapp     # auto-start on boot
systemctl status myapp     # check status
journalctl -u myapp -f     # follow service logs
journalctl -u myapp --since "1 hour ago"

# ── SYSTEM MONITORING ──────────────────────────────
top                  # live process monitor (q to quit)
htop                 # better top with colors
free -h              # memory usage (human readable)
df -h                # disk usage
du -sh /var/log/*    # directory sizes
vmstat 1             # system performance stats every 1s
iostat               # CPU and disk I/O stats

# Network
ss -tlnp             # listening TCP ports and processes
netstat -tlnp        # alternative to ss
lsof -i :3000        # what's using port 3000?
curl -I https://google.com  # HTTP headers
wget -O output.html https://example.com`,
        },
        {
          type: 'code',
          language: 'bash',
          title: 'File Permissions & User Management',
          content: `# ── PERMISSIONS ─────────────────────────────────────
# Format: [type][owner][group][others]
# Example: -rwxr-xr-- 1 fanny devs 4096 Jul 10 app.sh
# -    = file (d=directory, l=symlink)
# rwx  = owner can read(4), write(2), execute(1)
# r-x  = group can read, execute (not write)
# r--  = others can only read

chmod 755 script.sh   # rwxr-xr-x (owner=7, group=5, others=5)
chmod 600 .env        # rw------- (owner only read/write, IMPORTANT for secrets)
chmod 644 config.yml  # rw-r--r-- (typical for config files)
chmod +x deploy.sh    # add execute bit to owner
chmod -R 755 /var/www # recursive

chown fanny:devs file.txt        # change owner and group
chown -R nginx:nginx /var/www    # recursive

# ── USER MANAGEMENT ─────────────────────────────────
useradd -m -s /bin/bash deploy   # create user with home dir
passwd deploy                     # set password
usermod -aG sudo deploy           # add to sudo group
su - deploy                       # switch to user
id                                # show current user/groups
whoami                            # just the username

# ── SSH ──────────────────────────────────────────────
# Generate key pair (do this ONCE on your local machine)
ssh-keygen -t ed25519 -C "your@email.com"

# Copy public key to server
ssh-copy-id user@server-ip

# Connect
ssh user@server-ip
ssh -i ~/.ssh/mykey.pem ubuntu@ec2-ip  # AWS EC2

# ~/.ssh/config (makes SSH easy)
Host myserver
  HostName 192.168.1.100
  User deploy
  IdentityFile ~/.ssh/deploy_key
  Port 22

# Now just: ssh myserver`,
        },
        {
          type: 'code',
          language: 'bash',
          title: 'Nginx — Reverse Proxy Configuration',
          content: `# /etc/nginx/sites-available/myapp
server {
    listen 80;
    server_name myapp.com www.myapp.com;

    # Redirect HTTP to HTTPS
    return 301 https://\$host\$request_uri;
}

server {
    listen 443 ssl http2;
    server_name myapp.com www.myapp.com;

    ssl_certificate     /etc/letsencrypt/live/myapp.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/myapp.com/privkey.pem;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";
    add_header Strict-Transport-Security "max-age=31536000" always;

    # Proxy to Node.js app
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';  # WebSocket support
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_cache_bypass \$http_upgrade;
    }

    # Serve static files directly (bypass Node)
    location /static/ {
        alias /var/www/myapp/static/;
        expires 30d;  # aggressive caching
        add_header Cache-Control "public, immutable";
    }
}

# Enable site: ln -s /etc/nginx/sites-available/myapp /etc/nginx/sites-enabled/
# Test config: nginx -t
# Reload: systemctl reload nginx`,
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'systemctl manages services. start/stop/restart/enable/status are the core commands.',
            'chmod 600 for secrets (.env, SSH keys). chmod 755 for executables. chmod 644 for regular files.',
            'SSH key auth is required for production — password auth should be disabled.',
            'Nginx as reverse proxy: handles SSL termination, compression, caching, and proxies to app on localhost.',
            'lsof -i :PORT and ss -tlnp are your tools for diagnosing port conflicts in production.',
          ],
        },
      ],
      exercises: [
        {
          id: 'devops-permissions',
          title: 'Parse Linux File Permissions',
          description: 'Write a function that takes a permission string like "rwxr-xr--" and returns an object with {owner, group, others} where each is {read, write, execute} booleans.',
          type: 'coding',
          starterCode: `function parsePermissions(permStr) {
  // permStr is 9 characters like "rwxr-xr--"
  // First 3 = owner, next 3 = group, last 3 = others
  // Return: { owner: {read, write, execute}, group: {...}, others: {...} }

  function parseTriplet(s) {
    return {
      read:    s[0] === 'r',
      write:   s[1] === 'w',
      execute: s[2] === 'x',
    };
  }

  return {
    owner:  parseTriplet(permStr.slice(0, 3)),
    group:  parseTriplet(permStr.slice(3, 6)),
    others: parseTriplet(permStr.slice(6, 9)),
  };
}`,
          testCases: [
            {
              input: ['rwxr-xr--'],
              expected: {
                owner:  { read: true,  write: true,  execute: true  },
                group:  { read: true,  write: false, execute: true  },
                others: { read: true,  write: false, execute: false },
              },
            },
            {
              input: ['rw-------'],
              expected: {
                owner:  { read: true,  write: true,  execute: false },
                group:  { read: false, write: false, execute: false },
                others: { read: false, write: false, execute: false },
              },
            },
          ],
          hints: [
            'Split the 9-char string into three 3-char groups',
            'Each position: r=read, w=write, x=execute. Dash means no permission.',
            'slice(0,3) for owner, slice(3,6) for group, slice(6,9) for others',
          ],
        },
      ],
      quiz: [
        {
          type: 'fill_blank',
          question: 'The permission mode 600 means [BLANK] can read and write the file. This is the correct mode for [BLANK] files.',
          blanks: ['owner only', '.env/secret'],
          explanation: '600 in octal = 110 000 000 in binary = rw-------. Only the owner can read and write. No one else has any access. This is critical for .env files, SSH private keys, and any file containing credentials.',
        },
        {
          type: 'debug',
          question: 'What is wrong with this Nginx config location block?',
          code: `location /api/ {
    proxy_pass http://localhost:3000;
    # WebSocket endpoint at /api/ws is broken
}`,
          language: 'nginx',
          options: [
            'proxy_pass should use https, not http',
            'Missing proxy_set_header lines for WebSocket upgrade (Upgrade and Connection headers)',
            'The location should use exact match with = /api/',
            'Port 3000 is blocked by firewall',
          ],
          correct: 1,
          explanation: 'WebSockets require the HTTP Upgrade handshake. Nginx must forward the "Upgrade: websocket" and "Connection: upgrade" headers to the backend, or the WebSocket connection will fail. Add: proxy_set_header Upgrade $http_upgrade; proxy_set_header Connection "upgrade";',
        },
      ],
    },
    {
      id: 'devops-cicd',
      title: 'CI/CD Pipelines',
      duration: '40 min',
      sections: [
        {
          type: 'text',
          content: 'CI (Continuous Integration) means automatically building and testing code on every push. CD (Continuous Delivery/Deployment) means automatically deploying passing builds to production. Together, CI/CD eliminates "works on my machine" and enables teams to ship code dozens of times per day safely.',
        },
        {
          type: 'code',
          language: 'yaml',
          title: 'GitHub Actions — Complete CI/CD Pipeline',
          content: `# .github/workflows/deploy.yml
name: CI/CD Pipeline

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  # ── JOB 1: Test ─────────────────────────────────────
  test:
    runs-on: ubuntu-latest

    services:
      postgres:
        image: postgres:16
        env:
          POSTGRES_DB: testdb
          POSTGRES_USER: test
          POSTGRES_PASSWORD: test
        ports: ['5432:5432']
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-retries 5

    steps:
      - uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'              # cache node_modules

      - name: Install dependencies
        run: npm ci                 # clean install (uses lockfile)

      - name: Run linter
        run: npm run lint

      - name: Run type check
        run: npm run build -- --noEmit

      - name: Run tests
        run: npm test -- --coverage
        env:
          DATABASE_URL: postgres://test:test@localhost:5432/testdb
          JWT_SECRET: test-secret-only-for-ci

      - name: Upload coverage
        uses: codecov/codecov-action@v3

  # ── JOB 2: Build & Push Docker Image ───────────────
  build:
    needs: test                    # only run if tests pass
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'  # only on main branch

    steps:
      - uses: actions/checkout@v4

      - name: Login to Docker Hub
        uses: docker/login-action@v3
        with:
          username: \${{ secrets.DOCKERHUB_USERNAME }}
          password: \${{ secrets.DOCKERHUB_TOKEN }}

      - name: Build and push
        uses: docker/build-push-action@v5
        with:
          push: true
          tags: |
            myorg/myapp:latest
            myorg/myapp:\${{ github.sha }}

  # ── JOB 3: Deploy to Production ─────────────────────
  deploy:
    needs: build
    runs-on: ubuntu-latest

    steps:
      - name: Deploy via SSH
        uses: appleboy/ssh-action@v1
        with:
          host: \${{ secrets.SERVER_HOST }}
          username: deploy
          key: \${{ secrets.SSH_PRIVATE_KEY }}
          script: |
            docker pull myorg/myapp:latest
            docker stop myapp || true
            docker run -d --name myapp \\
              -p 3000:3000 \\
              -e DATABASE_URL=\$DATABASE_URL \\
              --restart unless-stopped \\
              myorg/myapp:latest`,
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'CI: test on every push, catch bugs early. Never merge broken code to main.',
            'CD: automatically deploy after tests pass. Reduces manual errors, enables fast iteration.',
            'GitHub Actions: YAML workflows, runs on GitHub servers. Free for public repos.',
            'Store secrets in GitHub Secrets — never in code or YAML files.',
            'Pipeline: lint → type-check → test → build image → push → deploy. Each step must pass for the next to run.',
          ],
        },
      ],
      exercises: [
        {
          id: 'devops-cicd-ex1',
          title: 'Pipeline Runner',
          description: 'Model a CI pipeline. Write runPipeline(stages) that takes an array of { name, passed } stages and returns { status, failedAt, ran }: run stages in order and STOP at the first failure (like a real pipeline). status is "success" if all pass, otherwise "failed". failedAt is the failing stage\'s name or null. ran is how many stages executed (including the failing one).',
          type: 'coding',
          starterCode: `function runPipeline(stages) {
  // run in order, stop at first failure
  // return { status, failedAt, ran }
}`,
          solution: `function runPipeline(stages) {
  let ran = 0;
  for (const stage of stages) {
    ran++;
    if (!stage.passed) {
      return { status: 'failed', failedAt: stage.name, ran };
    }
  }
  return { status: 'success', failedAt: null, ran };
}`,
          testCases: [
            {
              input: [[{ name: 'lint', passed: true }, { name: 'test', passed: true }, { name: 'build', passed: true }]],
              expected: { status: 'success', failedAt: null, ran: 3 },
              label: 'All green',
            },
            {
              input: [[{ name: 'lint', passed: true }, { name: 'test', passed: false }, { name: 'build', passed: true }]],
              expected: { status: 'failed', failedAt: 'test', ran: 2 },
              label: 'Stops at first failure — build never runs',
            },
            {
              input: [[]],
              expected: { status: 'success', failedAt: null, ran: 0 },
              label: 'Empty pipeline',
            },
          ],
          hints: [
            'Loop the stages in order and count each one you run.',
            'Return immediately when a stage fails — later stages must not run.',
            'If the loop finishes, everything passed.',
          ],
        },
        {
          id: 'devops-cicd-ex2',
          title: 'Set Up a Real CI Pipeline on This Project',
          type: 'project',
          description: 'Add GitHub Actions CI to a real repository (this CodeQuest app is perfect). Every push will automatically lint and build your code — exactly what employers expect you to know.',
          hints: [],
          projectSteps: [
            'In your repo, create the folder .github/workflows/ and a file ci.yml inside it.',
            'Define the trigger: on: [push, pull_request].',
            'Add a job with steps: actions/checkout@v4, actions/setup-node@v4 (node-version: 20, cache: npm), then npm ci.',
            'Add "npm run lint" and "npm run build" as separate steps — the job fails if either fails.',
            'Commit, push, and watch the run in the repository\'s Actions tab. Make a deliberate lint error to see it fail, then fix it.',
            'Stretch: add a status badge to your README.md and protect the main branch so PRs must pass CI before merging.',
          ],
        },
      ],
      quiz: [
        {
          question: 'What is the difference between Continuous Delivery and Continuous Deployment?',
          options: [
            'They are the same thing with different names',
            'Continuous Delivery requires manual approval to deploy; Continuous Deployment deploys automatically',
            'Continuous Delivery is for frontend; Continuous Deployment is for backend',
            'Continuous Deployment requires more tests than Continuous Delivery',
          ],
          correct: 1,
          explanation: 'Continuous Delivery means code is always in a deployable state and can be released with one click (manual gate). Continuous Deployment goes one step further — every passing build is automatically deployed to production with no human intervention.',
        },
        {
          type: 'fill_blank',
          question: 'In GitHub Actions, the "needs" keyword makes a job [BLANK] another job. Use [BLANK] to store sensitive values like API keys.',
          blanks: ['depend on', 'GitHub Secrets'],
          explanation: '"needs: test" means this job only runs if the "test" job succeeds. GitHub Secrets encrypts sensitive values and makes them available as ${{ secrets.MY_SECRET }} without exposing them in logs or YAML.',
        },
      ],
    },
    ...cloudDevopsExtraLessons,
  ],
};
