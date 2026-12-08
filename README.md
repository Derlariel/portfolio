# Kongphob Kongsan — Portfolio

A Next.js portfolio with an interactive Three.js scene. The app lives in `client/`.

## Local development

```sh
cd client
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run lint`, `npm run typecheck`, and `npm run build` from `client/` to verify changes.

## Editing and deployment

Portfolio content is in `client/src/data/information.ts`. The 3D model is built in `client/src/components/build-stack.ts`. For Vercel, use `client` as the Root Directory and Next.js as the Framework Preset.
