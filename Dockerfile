# ═══════════════════════════════════════════════════════════════
# Stage 1 │ base — Node.js runtime with pnpm installed
# ═══════════════════════════════════════════════════════════════
FROM node:22-slim AS base

# Install pnpm globally (matches version used in CI/local dev)
RUN npm install -g pnpm@11

WORKDIR /app

# ═══════════════════════════════════════════════════════════════
# Stage 2 │ deps — install node_modules
#   Copying lockfile before source maximises Docker layer cache:
#   source changes don't invalidate the installed-deps layer.
# ═══════════════════════════════════════════════════════════════
FROM base AS deps

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

# ═══════════════════════════════════════════════════════════════
# Stage 3 │ runner — final image
#   Includes Java (required by allure-commandline to generate
#   the HTML report). API-only tests need no browser binaries.
# ═══════════════════════════════════════════════════════════════
FROM base AS runner

# default-jre-headless gives us a JVM without a display server —
# the minimum needed to run the Allure CLI jar.
RUN apt-get update \
    && apt-get install -y --no-install-recommends default-jre-headless \
    && rm -rf /var/lib/apt/lists/*

# Copy installed node_modules from deps stage (not re-installed)
COPY --from=deps /app/node_modules ./node_modules

# Copy project source
COPY . .

# Security: run as a dedicated non-root user
RUN groupadd --system --gid 1001 pwuser \
    && useradd --system --uid 1001 --gid pwuser --no-create-home pwuser \
    && chown -R pwuser:pwuser /app

USER pwuser

# Mount this directory on the host to access the report after the run.
VOLUME ["/app/allure-report"]

# Run tests, capture exit code, generate the Allure HTML report,
# then exit with the original test exit code so Docker/Compose
# correctly reflects pass/fail.
CMD ["sh", "-c", "pnpm test; CODE=$?; pnpm allure:generate; exit $CODE"]
