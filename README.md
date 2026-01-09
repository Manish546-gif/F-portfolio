# REACR-DOG

A small React + Vite project that showcases a 3D dog model and interactive scene. Built with Vite and a React component that loads the GLB model and matcap textures located in `public/`.

Features
- React + Vite starter
- 3D model viewer (GLB) and matcap textures in `public/`

Getting started

1. Install dependencies

```bash
npm install
```

2. Run the development server

```bash
npm run dev
```

3. Open the app

Visit the URL shown in the terminal (usually http://localhost:5173).

Build & preview

```bash
npm run build
npm run preview
```

Project structure (important files)
- `src/` — React source files
- `src/components/Dog.jsx` — 3D dog component (model loader/renderer)
- `public/Models/dog.drc.glb` — GLB model used by the viewer
- `public/matcap/` — matcap images used for material styling

Contributing
- Open an issue or submit a PR. For small changes, update files, commit, and push to a feature branch.

License
- This repository currently has no license file. Add a `LICENSE` if you want to specify one.

Author
- Manish — https://github.com/Manish546-gif

Repository
- https://github.com/Manish546-gif/F-portfolio
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
