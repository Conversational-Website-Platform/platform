# Conversational Website Platform

An AI-powered website platform for service-based businesses,
designed to help visitors discover services, ask questions
and request appointments through a conversational interface.

The project is currently in its initial development stage.

## Technology Stack

- Next.js 16 — App Router
- React 19
- TypeScript 5
- Tailwind CSS 4
- ESLint 10
- pnpm 11

## Prerequisites

The current development environment uses:

- Node.js 24.14.0
- pnpm 11.1.2
- Git

## Getting Started

### 1. Clone the repository

```bash
git clone git@github.com:Conversational-Website-Platform/platform.git
cd platform
```

### 2. Install dependencies

```bash
pnpm install --frozen-lockfile
```

### 3. Start the development server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command                  | Description                  |
| ------------------------ | ---------------------------- |
| `pnpm dev`               | Start the development server |
| `pnpm build`             | Create a production build    |
| `pnpm start`             | Start the production server  |
| `pnpm lint`              | Run ESLint                   |
| `pnpm exec tsc --noEmit` | Run TypeScript type checking |

## Code Quality

Before submitting a pull request, ensure the following checks pass:

```bash
pnpm exec next typegen
pnpm exec tsc --noEmit
pnpm lint
pnpm build
```

## Running a Production Build Locally

```bash
pnpm build
pnpm start
```

## Package Management

This project uses pnpm.

Commit both `package.json` and `pnpm-lock.yaml` when modifying
dependencies. Use the package manager version specified in
`package.json`.
