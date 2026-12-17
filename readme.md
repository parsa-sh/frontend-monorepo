# Frontend Monorepo

A frontend monorepo built with **pnpm Workspaces** and **Turborepo**, containing multiple independently developed React applications, reusable shared packages, centralized configurations, and automated CI workflows.

The repository demonstrates how to organize, develop, build, and maintain multiple frontend applications within a single codebase.

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Repository Structure](#repository-structure)
- [Applications](#applications)
- [Shared Packages](#shared-packages)
- [Getting Started](#getting-started)
- [Development](#development)
- [Build and Lint](#build-and-lint)
- [Turborepo](#turborepo)
- [Caching](#caching)
- [Environment Variables](#environment-variables)
- [CI/CD](#cicd)
- [Adding a New Application](#adding-a-new-application)
- [Adding a Shared Package](#adding-a-shared-package)
- [Useful Commands](#useful-commands)

## Overview

This project uses a monorepo architecture to manage multiple frontend applications and shared packages in one Git repository.

Instead of maintaining separate repositories for every application, the monorepo provides:

- Centralized dependency management.
- Shared UI components.
- Reusable TypeScript and ESLint configurations.
- Independent application development.
- Coordinated builds and linting.
- Intelligent task execution through Turborepo.
- Local and remote build caching.
- Automated CI validation through GitHub Actions.

Each application maintains its own dependencies, source code, and development/build scripts while sharing common packages where appropriate.

## Tech Stack

| Technology | Purpose |
|---|---|
| pnpm | Package manager and workspace management |
| Turborepo | Task orchestration and build caching |
| TypeScript | Static type checking |
| React | UI development |
| Vite | Development server and bundler |
| Next.js | React framework |
| Tailwind CSS | Utility-first CSS framework |
| ESLint | Code quality and linting |
| GitHub Actions | Continuous Integration |
| Vercel Remote Cache | Shared build cache |

## Repository Structure

```text
frontend-monorepo/
│
├── apps/
│   ├── admin/
│   │   ├── src/
│   │   ├── public/
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── vite.config.ts
│   │
│   └── web/
│       ├── src/
│       ├── public/
│       ├── package.json
│       ├── next.config.ts
│       └── tsconfig.json
│
├── packages/
│   ├── ui/
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── Button.tsx
│   │   │   │   └── Button.css
│   │   │   └── index.ts
│   │   └── package.json
│   │
│   ├── typescript/
│   │   ├── base.json
│   │   ├── react-library.json
│   │   ├── nextjs.json
│   │   └── package.json
│   │
│   └── eslint-config/
│       ├── base.js
│       ├── react.js
│       ├── next.js
│       └── package.json
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── .gitignore
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
└── turbo.json
```

## Applications

Applications are located inside the `apps/` directory.

Each application is an independent workspace package with its own dependencies and scripts.

### Admin

**Location:** `apps/admin`

A React application powered by Vite and TypeScript.

Technologies:

- React
- TypeScript
- Vite
- Shared UI package
- Shared TypeScript configuration
- Shared ESLint configuration

Start the development server:

```bash
pnpm --filter admin dev
```

### Web

**Location:** `apps/web`

A Next.js application using React and TypeScript.

Technologies:

- Next.js
- React
- TypeScript
- Tailwind CSS
- Shared UI package
- Shared TypeScript configuration
- Shared ESLint configuration

Start the development server:

```bash
pnpm --filter web dev
```

## Shared Packages

Reusable packages are located inside the `packages/` directory.

They can be consumed by multiple applications through pnpm workspace dependencies.

### UI — `@repo/ui`

**Location:** `packages/ui`

Contains reusable React UI components shared between applications.

Current component:

- `Button`

Example:

```tsx
import { Button } from "@repo/ui";

export default function Example() {
  return (
    <Button variant="primary" onClick={() => alert("Clicked!")}>
      Click Me
    </Button>
  );
}
```

Supported button variants:

- `primary`
- `secondary`
- `danger`

### TypeScript Configuration — `@repo/typescript-config`

**Location:** `packages/typescript`

Provides centralized TypeScript configurations.

Available configurations:

| Configuration | Purpose |
|---|---|
| `base.json` | Common TypeScript compiler settings |
| `react-library.json` | React and TypeScript library configuration |
| `nextjs.json` | Next.js TypeScript configuration |

Example:

```json
{
  "extends": "@repo/typescript-config/react-library.json"
}
```

### ESLint Configuration — `@repo/eslint-config`

**Location:** `packages/eslint-config`

Provides reusable ESLint configurations.

Available configurations:

| Configuration | Purpose |
|---|---|
| `base` | General JavaScript and TypeScript rules |
| `react` | React and React Hooks rules |
| `next` | Next.js linting rules |

Example for a React application:

```js
import reactConfig from "@repo/eslint-config/react";

export default reactConfig;
```

Example for a Next.js application:

```js
import nextConfig from "@repo/eslint-config/next";

export default nextConfig;
```

## Getting Started

### Prerequisites

Install the following tools:

| Tool | Version |
|---|---|
| Node.js | 26.x |
| pnpm | 12.26.0 |
| Git | Any recent version |

Verify your environment:

```bash
node --version
pnpm --version
git --version
```

### Installation

Clone the repository:

```bash
git clone https://github.com/parsa-sh/frontend-monorepo.git
```

Navigate into the project:

```bash
cd frontend-monorepo
```

Install dependencies:

```bash
pnpm install
```

The repository uses a frozen lockfile in CI to ensure reproducible dependency installation.

## Development

Start all applications that define a `dev` script:

```bash
pnpm dev
```

Start only the Admin application:

```bash
pnpm --filter admin dev
```

Start only the Web application:

```bash
pnpm --filter web dev
```

Turborepo coordinates the development tasks across the workspace.

## Build and Lint

### Build all configured applications

```bash
pnpm build
```

The root build script runs:

```bash
turbo run build --filter=admin --filter=web
```

This builds the Admin and Web applications.

### Lint the workspace

```bash
pnpm lint
```

This runs ESLint tasks through Turborepo.

### Build a specific application

```bash
pnpm --filter admin build
```

```bash
pnpm --filter web build
```

## Turborepo

Turborepo is responsible for orchestrating tasks across the monorepo.

The root `turbo.json` defines the task configuration.

Current configuration:

```json
{
  "$schema": "https://turborepo.dev/schema.json",
  "globalEnv": ["DEPLOY_ENV"],
  "tasks": {
    "build": {
      "env": ["VITE_API_URL"],
      "inputs": [
        "$TURBO_DEFAULT$",
        ".env*"
      ],
      "outputs": [
        ".next/**",
        "!.next/cache/**",
        "dist/**"
      ]
    },
    "dev": {
      "cache": false,
      "persistent": true
    },
    "lint": {
      "dependsOn": ["^lint"]
    }
  }
}
```

### Task Configuration

| Property | Purpose |
|---|---|
| `tasks` | Defines workspace tasks |
| `env` | Environment variables included in a task's cache hash |
| `globalEnv` | Environment variables affecting all task hashes |
| `inputs` | Files considered when calculating task hashes |
| `outputs` | Generated files stored in the cache |
| `dependsOn` | Defines task dependencies |
| `cache: false` | Disables caching for a task |
| `persistent: true` | Keeps long-running tasks active |

### Task Filtering

Turborepo supports filtering to execute tasks only for selected applications.

Examples:

```bash
turbo run build --filter=admin
```

```bash
turbo run build --filter=web
```

```bash
turbo run build --filter=admin --filter=web
```

### Inspecting the Task Graph

Preview task execution without running tasks:

```bash
pnpm build --dry
```

Generate a task graph:

```bash
pnpm exec turbo run build --graph
```

These commands are useful for understanding task dependencies and execution order.

## Caching

Turborepo uses task hashing to determine whether a task needs to execute again.

When the inputs and relevant configuration remain unchanged, Turborepo can reuse a previous task result.

### Local Cache

Build outputs and task results are cached locally.

Run:

```bash
pnpm build
```

Run it again without changing any relevant inputs:

```bash
pnpm build
```

The second execution can reuse cached results.

### Remote Cache

This repository is connected to Vercel Remote Cache.

Remote caching allows multiple environments to share cached task results, including:

- Local development machines.
- GitHub Actions runners.
- Other authorized CI environments.

The remote cache can significantly reduce build times when previously generated task results are available.

Authentication is configured through:

- `TURBO_TOKEN`
- `TURBO_TEAM`

These values should be configured through secure environment variables or CI settings, not committed to the repository.

To link a local repository to the remote cache:

```bash
pnpm exec turbo login
pnpm exec turbo link
```

## Environment Variables

Turborepo uses environment variables when calculating task hashes.

This project currently uses:

| Variable | Purpose |
|---|---|
| `VITE_API_URL` | API endpoint used by the Vite application |
| `DEPLOY_ENV` | Global deployment environment |
| `TURBO_TOKEN` | Remote cache authentication |
| `TURBO_TEAM` | Remote cache team/scope |

### Application Environment Variables

The Admin application uses Vite environment variables.

Example: `apps/admin/.env`

```env
VITE_API_URL=http://localhost:5000/api
```

Access the variable in React or TypeScript:

```ts
const apiUrl = import.meta.env.VITE_API_URL;
```

**Security note:** Vite variables prefixed with `VITE_` are exposed to client-side code. Never store passwords, private API keys, or other secrets in them.

Environment files are excluded from Git through `.gitignore`. Create local `.env` files as needed.

## CI/CD

This repository uses GitHub Actions for Continuous Integration.

Workflow location:

```text
.github/workflows/ci.yml
```

### Workflow Triggers

The workflow executes on:

- Pushes to `master`.
- Pull requests targeting `master`.

### CI Pipeline

The workflow performs these steps:

1. Checks out the repository.
2. Sets up pnpm.
3. Sets up Node.js.
4. Installs dependencies using the frozen lockfile.
5. Runs ESLint.
6. Builds the applications.

### GitHub Actions Configuration

The workflow uses:

- Ubuntu latest runner.
- Node.js 26.
- pnpm 12.26.0.
- Turborepo Remote Cache.

### GitHub Secrets and Variables

Configure the following in the repository settings:

**Repository Secrets**

```text
TURBO_TOKEN
```

**Repository Variables**

```text
TURBO_TEAM
```

These credentials enable GitHub Actions to access Vercel Remote Cache.

The CI pipeline validates the repository automatically whenever changes are pushed or a pull request targets `master`.

A successful workflow indicates that dependency installation, linting, and configured application builds have completed successfully.

## Adding a New Application

To add another application:

1. Create a new directory inside `apps/`.
2. Initialize the application using your preferred framework.
3. Add a `package.json` with the appropriate scripts.
4. Configure TypeScript and ESLint using the shared packages.
5. Install shared workspace dependencies if needed.

Example:

```bash
mkdir apps/mobile-dashboard
```

The existing workspace configuration automatically includes directories matching:

```yaml
packages:
  - "apps/*"
  - "packages/*"
```

After adding the application, install dependencies:

```bash
pnpm install
```

Turborepo can then discover and execute its configured tasks.

## Adding a Shared Package

To add a reusable package:

1. Create a directory inside `packages/`.
2. Add a `package.json`.
3. Define the package name and exports.
4. Implement the shared functionality.
5. Add it as a workspace dependency in the applications that need it.

For example:

```bash
mkdir packages/utils
```

An application can consume a workspace package using:

```bash
pnpm --filter admin add @repo/utils@workspace:*
```

The `workspace:*` protocol ensures pnpm resolves the local workspace package instead of downloading a registry version.

## Useful Commands

| Command | Description |
|---|---|
| `pnpm install` | Install workspace dependencies |
| `pnpm dev` | Start all development tasks |
| `pnpm build` | Build configured applications |
| `pnpm lint` | Run workspace lint tasks |
| `pnpm --filter admin dev` | Start Admin |
| `pnpm --filter web dev` | Start Web |
| `pnpm --filter admin build` | Build Admin |
| `pnpm --filter web build` | Build Web |
| `pnpm build --dry` | Preview build task execution |
| `pnpm exec turbo run build --graph` | Generate the build task graph |
| `pnpm exec turbo login` | Authenticate with Turborepo |
| `pnpm exec turbo link` | Link the repository to a remote cache |

## Project Goals

This repository is intended to demonstrate practical monorepo development concepts:

- Managing multiple frontend applications.
- Sharing components and configurations.
- Centralizing dependency management.
- Coordinating application builds.
- Optimizing task execution and caching.
- Integrating remote caching.
- Automating quality checks and builds with GitHub Actions.

The architecture provides a foundation for expanding the repository with additional applications, shared libraries, and deployment workflows.

## License

No license has been specified for this repository yet.