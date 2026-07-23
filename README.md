# Prastuti website

Public product website for Prastuti, deployed as a static site on GitHub Pages.

Live site: [vinodspattar.in/prastuti-website](https://vinodspattar.in/prastuti-website/)

## Stack

- React 19 and TypeScript
- Vite
- Tailwind CSS 4
- Customized shadcn/ui primitives
- Phosphor icons

## Local development

```bash
pnpm install
pnpm dev
```

Run all local checks:

```bash
pnpm verify
```

## Production build

```bash
pnpm build
pnpm preview
```

The Vite base path is `/prastuti-website/` so the generated assets work at the
GitHub project Pages URL.

## Publishing

Pushes to `main` run the Pages workflow. The workflow verifies the site, builds
the static artifact, and deploys `dist`.

## License

No source license has been selected yet. The repository is publicly readable,
but reuse rights are not granted until a `LICENSE` file is added.
