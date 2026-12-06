# Front-end (Next.js)
FROM node:20-alpine

WORKDIR /app
# Same pnpm major version as pnpm-lock.yaml (lockfileVersion 9.0)
RUN npm install -g pnpm@9

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
ARG NEXT_PUBLIC_API_URL=http://localhost:8000
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
RUN pnpm build

EXPOSE 3000
CMD ["pnpm", "start"]
