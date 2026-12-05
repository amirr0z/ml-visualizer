# ML Laboratory

An interactive, browser-only machine-learning visualizer built with **Next.js, React, TypeScript, and Tailwind CSS**. It generates synthetic datasets locally and demonstrates how selected algorithms process them step by step. No backend, database, or external API is required.

The interface supports English and Persian (RTL), light/dark/system themes, configurable datasets, algorithm parameters, and step-by-step execution. The neural-network playground also provides configurable hidden layers, activation functions, training history, live weights, and a learned decision-boundary view.

## Contents

- [Getting started](#getting-started)
- [Available algorithms](#available-algorithms)
- [Application architecture](#application-architecture)
- [Source files and responsibilities](#source-files-and-responsibilities)
- [Dataset generation](#dataset-generation)
- [Neural-network implementation](#neural-network-implementation)
- [Build and deployment](#build-and-deployment)
- [راهنمای فارسی](#راهنمای-فارسی)

## Getting started

**Requirements:** Node.js 22 or newer and npm.

\`\`\`bash
npm ci
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000).

Useful commands:

| Command | Purpose |
| --- | --- |
| \`npm run dev\` | Start the development server |
| \`npm run build\` | Create a production Next.js build |
| \`npm start\` | Serve the production build |
| \`npm run lint\` | Run ESLint |
| \`npm run build:pages\` | Build the static GitHub Pages export |

## Available algorithms

The implementations are educational, step-oriented versions intended to make the underlying operations visible. They are not intended to replace optimized production ML libraries.

| Algorithm | Category | What the implementation demonstrates |
| --- | --- | --- |
| CART | Classification | Binary decision-tree construction using Gini impurity |
| C4.5 | Classification | Binary threshold splits selected using information gain ratio |
| KNN | Classification | Euclidean distances, nearest-neighbor ranking, and majority voting |
| SVM | Classification | A binary linear maximum-margin classifier trained with hinge-loss updates and L2 regularization |
| Naive Bayes | Classification | Gaussian class-conditional likelihoods, priors, and posterior scores |
| Neural Network | Classification | A configurable multilayer perceptron trained with backpropagation and gradient descent |
| K-Means | Clustering | Centroid initialization, point assignment, centroid updates, and convergence |
| Linear Regression | Regression | Slope/intercept optimization using mean-squared-error gradients |
| PCA | Dimensionality reduction | Centering, covariance, principal directions, explained variance, and projection |

**PCA is temporarily hidden from the algorithm sidebar.** Its source code, registry entry, guide, and engine dispatch remain in the project; this is a UI visibility change, not a deletion.

## Application architecture

The application follows a client-side, layered structure:

1. **App shell and providers** — the root layout configures global styles, theme, language, and motion preferences.
2. **Layout components** — the header, algorithm sidebar, and workspace layout arrange the application.
3. **Panels** — the dataset panel controls generated data and parameters; the execution panel controls the timeline; the visualization panel displays algorithm output and explanations.
4. **Workspace hooks** — React hooks own dataset state, algorithm parameters, computed results, and playback state.
5. **Algorithm engine** — a single dispatcher selects the implementation for the active algorithm.
6. **Algorithm modules** — individual files calculate results and emit ordered snapshots.
7. **Visualization components** — plots, trees, and neural-network views render those snapshots.
8. **Shared utilities** — common math helpers, parameter validation, timeline access, and formatting avoid duplicated logic.

### Data and execution flow

\`\`\`text
Dataset controls
      |
      v
useAlgorithmWorkspace ----> generateDataset
      |                           |
      |                           v
      +--------------------> generated points
      |
      v
runAlgorithm (algorithm engine)
      |
      v
algorithm implementation
      |
      v
AlgorithmResult: snapshots + metrics + summary
      |
      +----> ExecutionPanel (step / play / reset)
      |
      +----> VisualizationPanel (plot / tree / guide / metrics)
\`\`\`

The algorithm modules return snapshots rather than rendering UI. A snapshot represents one meaningful stage and can contain a title, explanation, metrics, assignments, centroids, a regression line, tree structure, or other visualization data. The execution timeline selects the snapshot shown at the current step.

The neural network has a separate training flow because it produces a history of model weights and loss values interactively. Its controls and execution controls are rendered into the corresponding panel slots using React portals.

## Source files and responsibilities

### Application and layout — \`src/app/\`

| File | Responsibility |
| --- | --- |
| \`app/page.tsx\` | Main client page. Creates the workspace hook and connects the sidebar, header, panels, and visualization. |
| \`app/layout.tsx\` | Root HTML layout, global providers, metadata, and application shell setup. |
| \`app/globals.css\` | Global styles, theme variables, responsive layout, panels, controls, plots, and scroll behavior. |
| \`app/icon.svg\` | Application icon. |

### Layout components — \`src/components/layout/\`

| File | Responsibility |
| --- | --- |
| \`AppHeader.tsx\` | Top bar, sidebar toggle, theme control, and language control. |
| \`AppSidebar.tsx\` | Algorithm navigation grouped by category. PCA is currently filtered out here for display only. |
| \`WorkspaceLayout.tsx\` | Arranges the control column and the independently scrollable visualization workspace. |

### Panels — \`src/components/panels/\`

| File | Responsibility |
| --- | --- |
| \`DatasetPanel.tsx\` | Dataset selection, sample count, noise, seed, and algorithm-specific parameters. It also provides the neural-network control portal target. |
| \`ExecutionPanel.tsx\` | Playback, reset, step navigation, and the general algorithm timeline; it provides the neural-network execution portal target. |
| \`VisualizationPanel.tsx\` | Chooses the correct visualization and displays current-step analysis, metrics, execution history, algorithm notes, and summary. |

### Providers — \`src/components/providers/\`

| File | Responsibility |
| --- | --- |
| \`ThemeProvider.tsx\` | Integrates \`next-themes\`, supports light/dark/system mode, and persists the theme preference. |
| \`LanguageProvider.tsx\` | English/Persian translation, persistent language preference, cross-tab synchronization, and document direction (LTR/RTL). |
| \`MotionProvider.tsx\` | Global Motion configuration and respect for the user's reduced-motion preference. |

### Visualizations — \`src/components/visualizations/\`

| File | Responsibility |
| --- | --- |
| \`ScatterPlot.tsx\` | Shared 2D plot for samples, class labels, cluster assignments, centroids, regression lines, decision splits, and PCA directions. |
| \`DecisionTreeView.tsx\` | Renders the current decision-tree structure and its connected nodes. |
| \`NeuralNetworkPlayground.tsx\` | Composes the neural-network controls, execution history, architecture, decision boundary, and training summary. |
| \`neural-network/NeuralNetworkControls.tsx\` | Activation-function and hidden-layer configuration controls. |
| \`neural-network/NeuralNetworkExecution.tsx\` | Neural-network-specific training timeline and playback controls. |
| \`neural-network/NetworkArchitecture.tsx\` | SVG network diagram; connection color, thickness, and labels reflect current weights. |
| \`neural-network/DecisionBoundary.tsx\` | Displays the model's output over a 2D grid together with the generated samples. |
| \`neural-network/TrainingSummary.tsx\` | Displays the current epoch, training sample count, and parameter count. |

### Hooks — \`src/hooks/\`

| File | Responsibility |
| --- | --- |
| \`useAlgorithmWorkspace.ts\` | Owns selected algorithm/dataset, sample count, noise, seed, parameters, generated data, algorithm result, current snapshot, and playback. It calls \`generateDataset\` and \`runAlgorithm\`. |
| \`useNeuralNetwork.ts\` | Owns neural-network architecture, activation, training frames, current step, play state, normalization statistics, and the decision-boundary grid. |
| \`useMounted.ts\` | Provides a client-mounted flag for UI that depends on browser-only APIs or portal targets. |

### Algorithm engine and shared code — \`src/lib/algorithms/\`

| File | Responsibility |
| --- | --- |
| \`types.ts\` | Shared algorithm names, parameters, input/result/snapshot types, phases, centroids, tree nodes, and visualization data structures. |
| \`catalog.ts\` | Algorithm groups, dataset choices, classification list, default guides, workflow notes, assumptions, and complexity descriptions. |
| \`registry.ts\` | Builds the algorithm-to-category registry and exposes category lookup. |
| \`engine.ts\` | Validates parameters and dispatches the selected algorithm to its implementation. |
| \`shared.ts\` | Reusable math and result helpers: distance, mean, variance, seeded random generator, shuffle, train/test split, accuracy, MSE, snapshot, and result creation. |
| \`utils.ts\` | Clamps and normalizes algorithm parameters before execution. |
| \`classification/classifiers.ts\` | KNN, Gaussian Naive Bayes, and linear SVM implementations. |
| \`classification/decisionTrees.ts\` | Shared tree-building logic for CART and C4.5, split criteria, prediction, and progressive tree snapshots. |
| \`clustering/kmeans.ts\` | Random or K-Means++ centroid initialization and iterative assignment/update procedure. |
| \`regression/linearRegression.ts\` | Linear regression optimized with gradient descent and evaluated using MSE and R². |
| \`dimensionalityReduction/pca.ts\` | Two-feature PCA: centering, covariance, eigenvalues/eigenvectors, explained variance, and projection. Retained but hidden from navigation for now. |

### Datasets, execution, and neural-network math — \`src/lib/\`

| File | Responsibility |
| --- | --- |
| \`datasets/generateDataset.ts\` | Seeded synthetic data generation for blobs, moons, circles, spiral, linear classification, XOR, and linear regression. |
| \`execution/timeline.ts\` | Safely retrieves the snapshot corresponding to a requested step. |
| \`utils/format.ts\` | Formats numeric metrics for display. |
| \`neural-network/types.ts\` | Activation, network, frame, training-point, and normalization-statistic types. |
| \`neural-network/math.ts\` | Activation functions and derivatives, seeded weight initialization, and forward propagation. |
| \`neural-network/training.ts\` | One full-batch training epoch: binary cross-entropy, backpropagation, gradient accumulation, gradient descent, and numerical-stability checks. |

### Project configuration and automation

- \`package.json\` and \`package-lock.json\`: scripts and pinned dependency graph.
- \`next.config.ts\`, \`tsconfig.json\`, and \`eslint.config.mjs\`: Next.js, TypeScript, and lint configuration.
- \`scripts/build-pages.cjs\`: prepares the static export for the repository's GitHub Pages path.
- \`.github/workflows/test.yml\`: validates pushes and pull requests on the test workflow.
- \`.github/workflows/deploy.yml\`: deploys the static site from the deployment branch (\`main\`).
- \`public/\`: static public assets.

## Key functions

The main functions form the path from user input to the rendered result:

| Function | File | Purpose |
| --- | --- | --- |
| `generateDataset(config)` | `datasets/generateDataset.ts` | Creates deterministic synthetic points from dataset type, sample count, noise, and seed. |
| `runAlgorithm(input)` | `algorithms/engine.ts` | Validates parameters and dispatches to the selected algorithm. |
| `runTree(points, params, seed, algorithm)` | `classification/decisionTrees.ts` | Trains CART or C4.5, predicts the held-out observations, and emits progressive tree snapshots. |
| `runKNN(points, params, seed)` | `classification/classifiers.ts` | Ranks training points by Euclidean distance and demonstrates K-neighbor voting on a query point. |
| `runNaiveBayes(points, seed)` | `classification/classifiers.ts` | Estimates Gaussian class statistics and evaluates posterior scores. |
| `runSVM(points, params, seed)` | `classification/classifiers.ts` | Trains and evaluates a binary linear SVM. |
| `runKMeans(points, params, seed)` | `clustering/kmeans.ts` | Initializes centroids and records assignment/update iterations until convergence. |
| `runLinearRegression(points, params)` | `regression/linearRegression.ts` | Optimizes the line parameters and records training/evaluation snapshots. |
| `runPCA(points)` | `dimensionalityReduction/pca.ts` | Computes the two-dimensional PCA transformation and projection. |
| `snapshot(...)` / `makeResult(...)` | `algorithms/shared.ts` | Create the common step and result structures consumed by the UI. |
| `getSnapshotAt(snapshots, step)` | `execution/timeline.ts` | Selects a valid snapshot for the current execution step. |
| `safeParameters(parameters)` | `algorithms/utils.ts` | Normalizes and bounds algorithm parameter values before dispatch. |

The workspace hook exposes actions such as `selectAlgorithm`, `updateParameter`, `resetExecution`, and `togglePlay`. The neural-network hook exposes `reset`, `applyArchitecture`, `setStep`, and `next` to control its own training history.

For neural networks, `init(sizes, seed)` initializes the model, `act` and `deriv` implement activation functions and derivatives, `forward` performs inference, and `trainOne` computes one full-batch backpropagation update.

## Dataset generation

All datasets are generated in the browser by \`generateDataset\`. A seeded pseudo-random generator makes a configuration reproducible: the same dataset type, sample count, noise, and seed produce the same points. Gaussian noise is applied to generated coordinates (the regression dataset uses noise in its target value). The available generators are:

- **Blobs:** Gaussian groups around fixed centers.
- **Moons:** two interleaving half-moon shapes.
- **Circles:** two concentric rings.
- **Spiral:** two interleaving spiral classes.
- **Linear:** two classes separated by a linear rule.
- **XOR:** classes assigned by the sign of the product of the two coordinates.
- **Regression:** a continuous target following an approximately linear relationship.

The application currently works with two input features, \`x\` and \`y\`, so the plots can show the data directly on a 2D plane.

## Neural-network implementation

The neural-network playground is a binary-classification multilayer perceptron with two input features and one sigmoid output. Hidden layers are fully connected and configurable. Supported hidden-layer activations are tanh, ReLU, sigmoid, and linear.

- \`math.ts\` initializes weights deterministically from the seed, applies activation functions, computes derivatives, and performs the forward pass.
- \`training.ts\` computes binary cross-entropy and backpropagates gradients through all layers. It applies full-batch gradient descent and includes gradient/weight bounds and non-finite-value checks.
- \`useNeuralNetwork.ts\` normalizes the two input features, manages saved frames, advances or replays training, and evaluates the network over a 30×30 grid for the decision-boundary view.
- \`NetworkArchitecture.tsx\` visualizes the live weights: sign is encoded by color and magnitude by line thickness.
- \`DecisionBoundary.tsx\` visualizes the output probability grid alongside the original points.

The displayed training loss is computed over the supplied training data. This compact playground does not currently create a separate held-out test split for neural-network training.

## Build and deployment

Run \`npm run build\` for a production build and \`npm run build:pages\` for the static GitHub Pages export. The export is written to \`out/\`. The GitHub Actions validation workflow runs on \`test\`; deployment is configured separately for \`main\`.

---

# راهنمای فارسی

آزمایشگاه یادگیری ماشین یک ابزار تعاملی و کاملا سمت کاربر برای مشاهده و یادگیری الگوریتم‌های یادگیری ماشین است که با **Next.js، React، TypeScript و Tailwind CSS** ساخته شده است. مجموعه‌داده‌ها در مرورگر تولید می‌شوند و اجرای الگوریتم‌ها به سرور، پایگاه داده یا API خارجی نیاز ندارد.

رابط برنامه از زبان فارسی و چیدمان راست‌چین، زبان انگلیسی، حالت روشن و تاریک و تنظیم خودکار پوسته پشتیبانی می‌کند. در بخش شبکه عصبی نیز می‌توان تعداد و اندازه لایه‌های پنهان، تابع فعال‌ساز و روند آموزش را مشاهده و تنظیم کرد.

## راه‌اندازی پروژه

**پیش‌نیاز:** Node.js نسخه 22 یا جدیدتر و npm.

\`\`\`bash
npm ci
npm run dev
\`\`\`

سپس آدرس [http://localhost:3000](http://localhost:3000) را در مرورگر باز کنید.

دستورهای کاربردی:

| دستور | کاربرد |
| --- | --- |
| \`npm run dev\` | اجرای سرور توسعه |
| \`npm run build\` | ساخت نسخه نهایی Next.js |
| \`npm start\` | اجرای نسخه نهایی |
| \`npm run lint\` | بررسی کد با ESLint |
| \`npm run build:pages\` | ساخت خروجی استاتیک برای GitHub Pages |

## الگوریتم‌های پیاده‌سازی‌شده

پیاده‌سازی‌ها با هدف آموزش و نمایش مرحله‌به‌مرحله مفاهیم طراحی شده‌اند و جایگزین کتابخانه‌های بهینه و تخصصی یادگیری ماشین نیستند.

| الگوریتم | دسته‌بندی | روش استفاده‌شده |
| --- | --- | --- |
| CART | دسته‌بندی | ساخت درخت تصمیم دودویی با معیار ناخالصی جینی |
| C4.5 | دسته‌بندی | تقسیم دودویی با استفاده از نسبت بهره اطلاعات |
| KNN | دسته‌بندی | محاسبه فاصله اقلیدسی، مرتب‌سازی همسایه‌ها و رأی‌گیری اکثریت |
| SVM | دسته‌بندی | SVM خطی دودویی با زیان لولا و منظم‌سازی L2 |
| Naive Bayes | دسته‌بندی | احتمال‌های پیشین و درست‌نمایی گاوسی برای هر کلاس |
| Neural Network | دسته‌بندی | پرسپترون چندلایه با پس‌انتشار خطا و گرادیان کاهشی |
| K-Means | خوشه‌بندی | مقداردهی اولیه مراکز، تخصیص نقاط و به‌روزرسانی مراکز |
| Linear Regression | رگرسیون | بهینه‌سازی شیب و عرض از مبدأ با گرادیان کاهشی |
| PCA | کاهش ابعاد | مرکزسازی داده، ماتریس کوواریانس، مؤلفه‌های اصلی و فرافکنی |

**الگوریتم PCA در حال حاضر به صورت موقت از منوی انتخاب الگوریتم مخفی شده است.** کد، راهنمای الگوریتم و اتصال آن به موتور اجرا حذف نشده‌اند؛ فقط نمایش آن در منوی کناری غیرفعال شده است.

## معماری کلی برنامه

ساختار پروژه به چند لایه اصلی تقسیم شده است:

1. **پوسته و فراهم‌کننده‌ها:** تنظیمات کلی برنامه، پوسته، زبان و تنظیمات انیمیشن را مدیریت می‌کنند.
2. **اجزای چیدمان:** سربرگ، منوی کناری و ساختار کلی فضای کاری را نمایش می‌دهند.
3. **پنل‌ها:** پنل داده برای انتخاب مجموعه‌داده و پارامترها، پنل اجرا برای کنترل مراحل و پنل نمایش برای نشان دادن نتایج و توضیحات استفاده می‌شوند.
4. **هوک‌ها:** وضعیت داده‌ها، الگوریتم انتخاب‌شده، پارامترها، نتایج و وضعیت اجرای مرحله‌ای را نگهداری می‌کنند.
5. **موتور الگوریتم:** بر اساس الگوریتم انتخاب‌شده، تابع پیاده‌سازی مربوطه را اجرا می‌کند.
6. **ماژول‌های الگوریتم:** محاسبات را انجام می‌دهند و خروجی را به صورت مجموعه‌ای از مراحل یا Snapshot برمی‌گردانند.
7. **اجزای بصری‌سازی:** نمودار پراکندگی، درخت تصمیم و ساختار شبکه عصبی را نمایش می‌دهند.
8. **توابع مشترک:** محاسبات عمومی، اعتبارسنجی پارامترها، مدیریت خط زمان و قالب‌بندی اعداد را انجام می‌دهند.

### جریان داده و اجرای الگوریتم

\`\`\`text
تنظیمات مجموعه‌داده
        |
        v
useAlgorithmWorkspace ----> generateDataset
        |                         |
        |                         v
        +--------------------> نقاط داده
        |
        v
runAlgorithm (موتور الگوریتم)
        |
        v
ماژول پیاده‌سازی الگوریتم
        |
        v
AlgorithmResult: مراحل + معیارها + خلاصه
        |
        +----> ExecutionPanel (مرحله / اجرا / توقف)
        |
        +----> VisualizationPanel (نمودار / درخت / توضیحات / معیارها)
\`\`\`

ماژول‌های الگوریتم مستقیما رابط کاربری را رسم نمی‌کنند. هر ماژول یک نتیجه شامل چند Snapshot تولید می‌کند. هر Snapshot نمایانگر یک مرحله از اجرای الگوریتم است و می‌تواند عنوان، توضیح، معیارهای عددی، تخصیص نقاط، مراکز خوشه‌ها، خط رگرسیون یا ساختار درخت را در خود داشته باشد. پنل اجرا مشخص می‌کند کدام Snapshot در حال حاضر نمایش داده شود.

شبکه عصبی جریان آموزشی جداگانه‌ای دارد، زیرا در طول آموزش تاریخچه وزن‌ها و مقدار خطا را ذخیره می‌کند. کنترل‌های اختصاصی شبکه عصبی با استفاده از React Portal در محل مناسب پنل‌های کنترل و اجرا قرار می‌گیرند.

## توضیح فایل‌ها و مسئولیت آن‌ها

### برنامه و چیدمان — \`src/app/\`

| فایل | مسئولیت |
| --- | --- |
| \`app/page.tsx\` | صفحه اصلی؛ هوک فضای کاری را فراخوانی می‌کند و اجزای سربرگ، منو، پنل‌ها و نمایش را به هم متصل می‌کند. |
| \`app/layout.tsx\` | چیدمان ریشه، تنظیمات HTML، فراهم‌کننده‌ها و اطلاعات صفحه را تعریف می‌کند. |
| \`app/globals.css\` | استایل‌های عمومی، متغیرهای پوسته، چیدمان واکنش‌گرا، پنل‌ها، کنترل‌ها و نمودارها. |
| \`app/icon.svg\` | آیکون برنامه. |

### اجزای چیدمان — \`src/components/layout/\`

| فایل | مسئولیت |
| --- | --- |
| \`AppHeader.tsx\` | سربرگ، دکمه منو، تغییر پوسته و تغییر زبان. |
| \`AppSidebar.tsx\` | منوی انتخاب الگوریتم‌ها بر اساس دسته‌بندی. در حال حاضر دسته کاهش ابعاد فقط از نمایش منو فیلتر شده است. |
| \`WorkspaceLayout.tsx\` | چیدمان ستون کنترل‌ها و فضای مستقل و قابل پیمایش برای نمایش نتایج. |

### پنل‌ها — \`src/components/panels/\`

| فایل | مسئولیت |
| --- | --- |
| \`DatasetPanel.tsx\` | انتخاب مجموعه‌داده، تعداد نمونه‌ها، نویز، Seed و پارامترهای الگوریتم. محل قرارگیری کنترل‌های شبکه عصبی را نیز فراهم می‌کند. |
| \`ExecutionPanel.tsx\` | کنترل اجرا، توقف، بازنشانی و جابه‌جایی بین مراحل؛ محل کنترل اجرای شبکه عصبی را هم فراهم می‌کند. |
| \`VisualizationPanel.tsx\` | انتخاب نمایش مناسب الگوریتم و نمایش نمودار، تحلیل مرحله فعلی، معیارها، تاریخچه اجرا، راهنما و خلاصه. |

### فراهم‌کننده‌ها — \`src/components/providers/\`

| فایل | مسئولیت |
| --- | --- |
| \`ThemeProvider.tsx\` | اتصال کتابخانه next-themes و مدیریت حالت روشن، تاریک و خودکار و ذخیره انتخاب پوسته. |
| \`LanguageProvider.tsx\` | ترجمه انگلیسی و فارسی، ذخیره زبان انتخابی، هماهنگی بین تب‌ها و تنظیم جهت صفحه. |
| \`MotionProvider.tsx\` | تنظیم عمومی انیمیشن‌ها با Motion و رعایت تنظیم کاهش حرکت سیستم کاربر. |

### اجزای بصری‌سازی — \`src/components/visualizations/\`

| فایل | مسئولیت |
| --- | --- |
| \`ScatterPlot.tsx\` | نمودار دوبعدی مشترک برای نقاط، برچسب کلاس‌ها، تخصیص خوشه‌ها، مراکز، خط رگرسیون، تقسیم‌های درخت و جهت مؤلفه‌های PCA. |
| \`DecisionTreeView.tsx\` | نمایش ساختار درخت تصمیم و اتصال گره‌ها. |
| \`NeuralNetworkPlayground.tsx\` | ترکیب کنترل‌های شبکه عصبی، تاریخچه اجرا، معماری شبکه، مرز تصمیم و خلاصه آموزش. |
| \`neural-network/NeuralNetworkControls.tsx\` | کنترل تابع فعال‌ساز و اندازه و تعداد لایه‌های پنهان. |
| \`neural-network/NeuralNetworkExecution.tsx\` | خط زمان و کنترل اجرای مراحل آموزش شبکه عصبی. |
| \`neural-network/NetworkArchitecture.tsx\` | نمایش گرافیکی شبکه؛ رنگ، ضخامت و برچسب اتصال‌ها بر اساس وزن‌های فعلی تغییر می‌کنند. |
| \`neural-network/DecisionBoundary.tsx\` | نمایش خروجی مدل روی یک شبکه دوبعدی به همراه نقاط داده. |
| \`neural-network/TrainingSummary.tsx\` | نمایش دوره فعلی، تعداد نمونه‌های آموزشی و تعداد پارامترها. |

### هوک‌ها — \`src/hooks/\`

| فایل | مسئولیت |
| --- | --- |
| \`useAlgorithmWorkspace.ts\` | مدیریت الگوریتم و داده انتخاب‌شده، تعداد نمونه، نویز، Seed، پارامترها، تولید داده، نتیجه الگوریتم، Snapshot فعلی و اجرای مرحله‌ای. این هوک از \`generateDataset\` و \`runAlgorithm\` استفاده می‌کند. |
| \`useNeuralNetwork.ts\` | مدیریت معماری شبکه، تابع فعال‌ساز، فریم‌های آموزش، مرحله فعلی، اجرای پیوسته، آمار نرمال‌سازی و شبکه نقاط مرز تصمیم. |
| \`useMounted.ts\` | تشخیص آماده شدن بخش سمت کاربر؛ برای APIهای مرورگر و محل Portalها استفاده می‌شود. |

### موتور و کدهای مشترک الگوریتم‌ها — \`src/lib/algorithms/\`

| فایل | مسئولیت |
| --- | --- |
| \`types.ts\` | تعریف نام الگوریتم‌ها، پارامترها، ورودی و خروجی، Snapshot، فاز اجرا، مرکز خوشه، گره درخت و داده‌های مورد نیاز نمایش. |
| \`catalog.ts\` | گروه‌بندی الگوریتم‌ها، فهرست مجموعه‌داده‌ها، فهرست الگوریتم‌های دسته‌بندی و توضیحات، مراحل، فرض‌ها و پیچیدگی الگوریتم‌ها. |
| \`registry.ts\` | ساخت فهرست ارتباط الگوریتم با دسته‌بندی و ارائه تابع پیدا کردن دسته هر الگوریتم. |
| \`engine.ts\` | اعتبارسنجی پارامترها و ارسال اجرای الگوریتم به تابع پیاده‌سازی مربوطه. |
| \`shared.ts\` | توابع مشترک فاصله، میانگین، واریانس، تولید عدد تصادفی با Seed، درهم‌ریزی داده، تقسیم آموزش و آزمون، Accuracy، MSE، ساخت Snapshot و ساخت نتیجه. |
| \`utils.ts\` | محدودسازی و اصلاح مقادیر پارامترهای الگوریتم پیش از اجرا. |
| \`classification/classifiers.ts\` | پیاده‌سازی KNN، Gaussian Naive Bayes و SVM خطی. |
| \`classification/decisionTrees.ts\` | منطق مشترک ساخت درخت برای CART و C4.5، معیار انتخاب تقسیم، پیش‌بینی و تولید Snapshotهای مرحله‌ای درخت. |
| \`clustering/kmeans.ts\` | انتخاب مراکز اولیه با روش تصادفی یا K-Means++ و اجرای تکراری تخصیص نقاط و به‌روزرسانی مراکز. |
| \`regression/linearRegression.ts\` | آموزش رگرسیون خطی با گرادیان کاهشی و ارزیابی با MSE و R². |
| \`dimensionalityReduction/pca.ts\` | اجرای PCA برای دو ویژگی: مرکزسازی، محاسبه کوواریانس، مقادیر و بردارهای ویژه، واریانس تبیین‌شده و فرافکنی. فعلا از منو مخفی است اما حفظ شده است. |

### تولید داده، خط زمان و ریاضیات شبکه عصبی — \`src/lib/\`

| فایل | مسئولیت |
| --- | --- |
| \`datasets/generateDataset.ts\` | تولید مجموعه‌داده‌های مصنوعی blobs، moons، circles، spiral، linear، XOR و linear regression با Seed مشخص. |
| \`execution/timeline.ts\` | دریافت Snapshot متناظر با شماره مرحله درخواستی. |
| \`utils/format.ts\` | قالب‌بندی معیارهای عددی برای نمایش در رابط کاربری. |
| \`neural-network/types.ts\` | تعریف نوع تابع فعال‌ساز، شبکه، فریم آموزش، نمونه آموزشی و آمار نرمال‌سازی. |
| \`neural-network/math.ts\` | توابع فعال‌ساز و مشتق آن‌ها، مقداردهی اولیه وزن‌ها با Seed و اجرای Forward Propagation. |
| \`neural-network/training.ts\` | اجرای یک دوره کامل آموزش: محاسبه Binary Cross-Entropy، پس‌انتشار خطا، جمع گرادیان‌ها، گرادیان کاهشی و بررسی پایداری عددی. |

### تنظیمات و خودکارسازی پروژه

- \`package.json\` و \`package-lock.json\`: دستورهای پروژه و نسخه وابستگی‌ها.
- \`next.config.ts\`، \`tsconfig.json\` و \`eslint.config.mjs\`: تنظیمات Next.js، TypeScript و ESLint.
- \`scripts/build-pages.cjs\`: آماده‌سازی خروجی استاتیک برای مسیر GitHub Pages.
- \`.github/workflows/test.yml\`: اعتبارسنجی تغییرات در گردش‌کار شاخه test.
- \`.github/workflows/deploy.yml\`: انتشار خروجی استاتیک از شاخه انتشار یعنی \`main\`.
- \`public/\`: فایل‌های استاتیک عمومی پروژه.

## توابع اصلی پروژه

توابع اصلی، ورودی کاربر را به نتیجه قابل نمایش در رابط کاربری تبدیل می‌کنند:

| تابع | فایل | کاربرد |
| --- | --- | --- |
| `generateDataset(config)` | `datasets/generateDataset.ts` | تولید نقاط مصنوعی بر اساس نوع داده، تعداد نمونه، نویز و Seed. |
| `runAlgorithm(input)` | `algorithms/engine.ts` | اعتبارسنجی پارامترها و ارسال درخواست به پیاده‌سازی الگوریتم انتخاب‌شده. |
| `runTree(points, params, seed, algorithm)` | `classification/decisionTrees.ts` | آموزش CART یا C4.5، پیش‌بینی نمونه‌های آزمون و تولید مراحل تدریجی درخت. |
| `runKNN(points, params, seed)` | `classification/classifiers.ts` | مرتب‌سازی نقاط آموزشی بر اساس فاصله اقلیدسی و نمایش رأی‌گیری K همسایه برای یک نمونه. |
| `runNaiveBayes(points, seed)` | `classification/classifiers.ts` | تخمین آمار گاوسی کلاس‌ها و محاسبه امتیازهای پسین. |
| `runSVM(points, params, seed)` | `classification/classifiers.ts` | آموزش و ارزیابی SVM خطی دودویی. |
| `runKMeans(points, params, seed)` | `clustering/kmeans.ts` | مقداردهی اولیه مراکز و ثبت مراحل تخصیص و به‌روزرسانی تا همگرایی. |
| `runLinearRegression(points, params)` | `regression/linearRegression.ts` | بهینه‌سازی پارامترهای خط و ثبت مراحل آموزش و ارزیابی. |
| `runPCA(points)` | `dimensionalityReduction/pca.ts` | محاسبه تبدیل PCA دوبعدی و فرافکنی داده‌ها. |
| `snapshot(...)` و `makeResult(...)` | `algorithms/shared.ts` | ساخت ساختار مشترک مراحل اجرا و نتیجه الگوریتم برای رابط کاربری. |
| `getSnapshotAt(snapshots, step)` | `execution/timeline.ts` | انتخاب Snapshot معتبر بر اساس مرحله فعلی اجرا. |
| `safeParameters(parameters)` | `algorithms/utils.ts` | اصلاح و محدود کردن مقادیر پارامترها پیش از اجرای الگوریتم. |

هوک فضای کاری توابعی مانند `selectAlgorithm`، `updateParameter`، `resetExecution` و `togglePlay` را برای مدیریت انتخاب‌ها و اجرای مرحله‌ای فراهم می‌کند. هوک شبکه عصبی نیز توابع `reset`، `applyArchitecture`، `setStep` و `next` را برای کنترل تاریخچه آموزش در اختیار رابط کاربری قرار می‌دهد.

در شبکه عصبی، تابع `init(sizes, seed)` مدل را مقداردهی اولیه می‌کند، توابع `act` و `deriv` تابع فعال‌ساز و مشتق آن را پیاده‌سازی می‌کنند، `forward` محاسبه رو به جلو را انجام می‌دهد و `trainOne` یک به‌روزرسانی کامل وزن‌ها با پس‌انتشار خطا را اجرا می‌کند.

## تولید مجموعه‌داده‌ها

تمام داده‌ها در مرورگر و با تابع \`generateDataset\` تولید می‌شوند. مولد عدد تصادفی Seedدار باعث می‌شود با نوع مجموعه‌داده، تعداد نمونه، نویز و Seed یکسان، نقاط یکسانی تولید شوند. نویز گاوسی به مختصات نقاط اضافه می‌شود؛ در مجموعه‌داده رگرسیون، نویز روی مقدار متغیر هدف اعمال می‌شود.

- **Blobs:** چند گروه گاوسی در اطراف مراکز ثابت.
- **Moons:** دو نیم‌دایره درهم‌تنیده.
- **Circles:** دو حلقه هم‌مرکز.
- **Spiral:** دو مارپیچ درهم‌تنیده.
- **Linear:** دو کلاس که با یک قانون خطی از هم جدا می‌شوند.
- **XOR:** کلاس هر نقطه بر اساس علامت حاصل‌ضرب دو مختصات تعیین می‌شود.
- **Regression:** مقدار هدف پیوسته با رابطه‌ای تقریبا خطی.

در نسخه فعلی، داده‌ها دو ویژگی ورودی \`x\` و \`y\` دارند؛ بنابراین نمایش مستقیم آن‌ها روی صفحه دوبعدی امکان‌پذیر است.

## پیاده‌سازی شبکه عصبی

شبکه عصبی یک پرسپترون چندلایه برای دسته‌بندی دودویی است که دو ویژگی ورودی و یک خروجی سیگموید دارد. لایه‌های پنهان کاملا متصل هستند و تعداد و اندازه آن‌ها قابل تغییر است. توابع فعال‌ساز پشتیبانی‌شده برای لایه‌های پنهان عبارت‌اند از tanh، ReLU، sigmoid و linear.

- فایل \`math.ts\` وزن‌ها را به صورت قطعی و بر اساس Seed مقداردهی اولیه می‌کند، توابع فعال‌ساز و مشتق‌ها را محاسبه می‌کند و Forward Propagation را انجام می‌دهد.
- فایل \`training.ts\` خطای Binary Cross-Entropy را محاسبه کرده و گرادیان‌ها را با روش Backpropagation در تمام لایه‌ها به عقب منتقل می‌کند. سپس از گرادیان کاهشی دسته‌ای استفاده می‌کند و محدودیت‌هایی برای گرادیان و وزن‌ها و بررسی مقادیر نامعتبر دارد.
- هوک \`useNeuralNetwork.ts\` دو ویژگی ورودی را نرمال‌سازی می‌کند، فریم‌های آموزش را نگهداری می‌کند، امکان حرکت در تاریخچه یا ادامه آموزش را می‌دهد و خروجی شبکه را روی یک شبکه 30 در 30 برای نمایش مرز تصمیم محاسبه می‌کند.
- کامپوننت \`NetworkArchitecture.tsx\` وزن‌های زنده را نمایش می‌دهد؛ علامت وزن با رنگ و اندازه آن با ضخامت خط مشخص می‌شود.
- کامپوننت \`DecisionBoundary.tsx\` احتمال خروجی مدل را در کنار نقاط اصلی داده نمایش می‌دهد.

مقدار خطای نمایش‌داده‌شده روی داده آموزشی ورودی محاسبه می‌شود. در این نسخه آموزشی، برای شبکه عصبی مجموعه آزمون جداگانه‌ای ایجاد نمی‌شود.

## ساخت و انتشار

برای ساخت نسخه نهایی از \`npm run build\` و برای خروجی استاتیک GitHub Pages از \`npm run build:pages\` استفاده کنید. خروجی استاتیک در پوشه \`out/\` قرار می‌گیرد. گردش‌کار GitHub Actions برای اعتبارسنجی روی شاخه \`test\` اجرا می‌شود و انتشار سایت به صورت جداگانه از شاخه \`main\` پیکربندی شده است.
