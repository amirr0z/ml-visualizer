# ML Laboratory

An interactive, browser-only machine learning visualizer built with Next.js, React, TypeScript, and Tailwind CSS. Datasets are generated locally in the browser; no backend or external API is required.

## Run locally

Requires Node.js 22 or newer.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

For a production server build:

```bash
npm run build
npm start
```

## GitHub Pages

Build the static export locally:

```bash
npm run build:pages
```

The exported site is written to `out/`. The Pages build applies the repository base path automatically. The deployment workflow uses this command when a push reaches `main`; the `test` branch has its own build-validation workflow and does not deploy.

## Project structure

```text
src/
├── app/                         # Next.js route, root layout, global styles
├── components/
│   ├── layout/                  # App header, sidebar, workspace composition
│   ├── panels/                  # Dataset, execution, and visualization panels
│   ├── providers/               # Theme provider
│   └── visualizations/
│       ├── neural-network/      # NN controls, execution, architecture, boundary
│       ├── NeuralNetworkPlayground.tsx
│       ├── DecisionTreeView.tsx
│       └── ScatterPlot.tsx
├── hooks/
│   ├── useAlgorithmWorkspace.ts # Shared workspace state and algorithm playback
│   └── useNeuralNetwork.ts      # NN training state and history
└── lib/
    ├── algorithms/              # Algorithm registry, metadata, engine, implementations
    ├── datasets/                 # Synthetic dataset generation
    ├── execution/                # Execution timeline helpers
    ├── neural-network/           # NN types, forward pass, initialization, training
    └── utils/                    # Shared formatting helpers
```

## Architecture notes

- `app/page.tsx` composes the layout and panels; workspace state lives in a dedicated hook.
- Algorithm implementations are dispatched through `lib/algorithms/engine.ts`.
- The neural-network playground is split by responsibility. Its mathematical operations and training updates are separate from React state and presentation components.
- Dataset and execution controls remain in the side column. The visualization workspace retains its independently scrollable area.
- Computation is client-side; the project does not require a server for its algorithms.

## Validation

Pushes to `test` run the normal Next.js production build and the GitHub Pages static export. The Pages deployment workflow is restricted to `main`.
