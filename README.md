# Designado – Customer Support Agent Studio

This repository contains a Next.js marketing and product overview experience for **Designado**, an AI-powered customer support agent. The app lives in the `web` directory and is optimized for deployment to Vercel.

## Structure

- `web/` – Next.js 16 application with Tailwind CSS 4, TypeScript, and modular UI components
- `web/src/components/` – Feature modules such as the hero, configurator, and automation playbook
- `web/public/` – Static assets

## Development

```bash
cd web
npm install
npm run dev
```

The site becomes available at http://localhost:3000.

## Production Checks

```bash
npm run lint
npm run build
```

Both commands must succeed before deploying to Vercel.

## Deployment

From inside the `web` directory, run:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-0878fc59
```

After deployment, verify the live URL: https://agentic-0878fc59.vercel.app
