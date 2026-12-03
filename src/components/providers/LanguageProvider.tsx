"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore, type ReactNode } from "react";

type Language = "en" | "fa";
type LanguageContextValue = { language: Language; setLanguage: (language: Language) => void; t: (value: string) => string };

const fa: Record<string, string> = {
  "Interactive algorithm workspace": "محیط تعاملی الگوریتم‌ها",
  "Interactive Learning": "یادگیری تعاملی",
  "initialization": "مقداردهی اولیه",
  "works": "عمل می‌کند",
  "observations": "مشاهده",
  "samples": "نمونه",
  "features": "ویژگی",
  "Epoch": "دوره آموزش",
  "Epochs": "دوره‌های آموزش",
  "Initialization": "مقداردهی اولیه",
  "assignment": "تخصیص",
  "update": "به‌روزرسانی",
  "evaluation": "ارزیابی",
  "converged": "همگرا شده",
  "training": "آموزش",
  "Ready": "آماده",
  "Paused": "متوقف",
  "Training": "در حال آموزش",
  "Step": "گام",
  "Reset": "بازنشانی",
  "Feature 1": "ویژگی ۱",
  "Feature 2": "ویژگی ۲",
  "Cluster": "خوشه",
  "Class": "کلاس",
  "Centroids": "مراکز خوشه‌ها",
  "Cyan: positive class": "فیروزه‌ای: کلاس مثبت",
  "Purple: negative class": "بنفش: کلاس منفی",
  "Learned decision boundary": "مرز تصمیم یادگرفته‌شده",
  "Binary cross-entropy": "آنتروپی متقاطع دودویی",
  "layers": "لایه",
  "Hidden layer": "لایه پنهان",
  "+ Add layer": "افزودن لایه",
  "Remove last": "حذف لایه آخر",
  "Apply architecture": "اعمال معماری",
  "Training loss": "خطای آموزش",
  "blobs": "خوشه‌های گاوسی",
  "moons": "ماه‌ها",
  "circles": "دایره‌ها",
  "spiral": "مارپیچ",
  "linear": "خطی",
  "linear-regression": "رگرسیون",
  "xor": "XOR",
  "Center the data": "داده‌ها را مرکزسازی کنید",
  "Calculate covariance matrix": "ماتریس کوواریانس را محاسبه کنید",
  "Calculate principal components": "مؤلفه‌های اصلی را محاسبه کنید",
  "Project observations": "نمونه‌ها را فرافکنی کنید",
  "Variance X": "واریانس X",
  "Variance Y": "واریانس Y",
  "Covariance XY": "کوواریانس XY",
  "Explained variance": "واریانس تبیین‌شده",
  "Reduced dimensions": "ابعاد کاهش‌یافته",
  "Eigenvalue 1": "مقدار ویژه ۱",
  "Eigenvalue 2": "مقدار ویژه ۲",
  "PC1": "مؤلفه اصلی اول",
  "PC2": "مؤلفه اصلی دوم",
  "PC1 variance": "واریانس مؤلفه اول",
  "PC2 variance": "واریانس مؤلفه دوم",
  "Initialize weights and biases": "مقداردهی اولیه وزن‌ها و بایاس‌ها",
  "Algorithm": "الگوریتم",
  "Data visualization": "نمایش داده‌ها",
  "Current step analysis": "تحلیل گام فعلی",
  "Execution history": "تاریخچه اجرا",
  "Model summary": "خلاصه مدل",
  "Mathematical expression": "عبارت ریاضی",
  "Core idea": "ایده اصلی",
  "Algorithm workflow": "مراحل الگوریتم",
  "Assumptions & interpretation": "فرضیات و تفسیر",
  "Computational note": "نکته محاسباتی",
  "Dataset Information": "اطلاعات مجموعه‌داده",
  "Dataset Parameters": "پارامترهای مجموعه‌داده",
  "Dataset Generator": "تولیدکننده مجموعه‌داده",
  "Synthetic 2D data": "داده مصنوعی دوبعدی",
  "Number of samples": "تعداد نمونه‌ها",
  "Regenerate samples": "تولید مجدد نمونه‌ها",
  "Regenerate": "تولید مجدد",
  "Learning rate": "نرخ یادگیری",
  "Training epochs": "تعداد دوره‌های آموزش",
  "Number of clusters (K)": "تعداد خوشه‌ها (K)",
  "Neighbors (K)": "تعداد همسایه‌ها (K)",
  "Maximum tree depth": "حداکثر عمق درخت",
  "Regularization (λ)": "منظم‌سازی (λ)",
  "Random": "تصادفی",
  "K-Means++": "K-Means++",
  "Samples": "نمونه‌ها",
  "Features": "ویژگی‌ها",
  "Noise": "نویز",
  "Seed": "بذر تصادفی",
  "Gaussian clusters": "خوشه‌های گاوسی",
  "Nonlinear separation": "جداسازی غیرخطی",
  "Concentric rings": "حلقه‌های هم‌مرکز",
  "Interlocking spirals": "مارپیچ‌های درهم‌تنیده",
  "Linear separation": "جداسازی خطی",
  "Browser environment": "محیط مرورگر",
  "Toggle theme": "تغییر پوسته",
  "Workspace": "محیط کار",
  "Algorithm Explorer": "کاوشگر الگوریتم‌ها",
  "Algorithms": "الگوریتم‌ها",
  "Classification": "دسته‌بندی",
  "Clustering": "خوشه‌بندی",
  "Regression": "رگرسیون",
  "Dimensionality Reduction": "کاهش ابعاد",
  "Local computation": "پردازش محلی",
  "Dataset": "مجموعه‌داده",
  "Execution": "اجرا",
  "Algorithm Workspace": "محیط کار الگوریتم",
  "Observe how the selected algorithm changes the data representation.": "تغییر نمایش داده‌ها را هنگام اجرای الگوریتم انتخاب‌شده مشاهده کنید.",
  "Supervised labels visible": "برچسب‌های نظارت‌شده قابل مشاهده‌اند",
  "Unsupervised view": "نمای بدون نظارت",
  "Detailed explanation synchronized with the execution controls.": "توضیحات این بخش با کنترل‌های اجرا هماهنگ است.",
  "Ready to execute": "آماده اجرا",
  "Constructed decision tree — step": "درخت تصمیم ساخته‌شده — گام",
  "No additional numeric details are emitted for this step.": "برای این گام، جزئیات عددی دیگری تولید نشده است.",
  "How": "نحوه عملکرد",
  "Algorithm overview and the reasoning behind each stage.": "مروری بر الگوریتم و توضیح منطق هر یک از مراحل آن.",
  "Select any recorded stage to inspect its state and calculations.": "برای مشاهده وضعیت و محاسبات، یکی از مراحل ثبت‌شده را انتخاب کنید.",
  "Overall interpretation of this algorithm run.": "تفسیر کلی اجرای این الگوریتم.",
  "Execution steps": "گام‌های اجرا",
  "Training data": "داده آموزش",
  "Current stage": "مرحله فعلی",
  "Blobs": "خوشه‌های گاوسی",
  "Moons": "ماه‌ها",
  "Circles": "دایره‌ها",
  "Spiral": "مارپیچ",
  "Linear": "خطی",
  "XOR": "XOR",
  "Continuous linear target": "هدف خطی پیوسته",
  "Builds a binary decision tree by repeatedly selecting the feature threshold that produces the purest child nodes. This implementation uses Gini impurity.": "این الگوریتم با انتخاب پیاپی آستانه‌ای که خالص‌ترین گره‌های فرزند را ایجاد می‌کند، یک درخت تصمیم دودویی می‌سازد. معیار انتخاب تقسیم در این پیاده‌سازی ناخالصی جینی است.",
  "A decision-tree learner that chooses splits using information gain ratio, reducing the bias of information gain toward attributes with many possible values.": "این روش یک درخت تصمیم می‌سازد و برای انتخاب تقسیم از نسبت بهره اطلاعات استفاده می‌کند. این معیار، سوگیری بهره اطلاعات به سمت ویژگی‌هایی با تعداد مقادیر زیاد را کاهش می‌دهد.",
  "A lazy, instance-based method. It predicts a query point from the labels of its nearest training observations.": "یک روش تنبل و مبتنی بر نمونه است. برچسب نقطه ورودی را با توجه به برچسب نزدیک‌ترین نمونه‌های آموزشی پیش‌بینی می‌کند.",
  "Learns a separating hyperplane that aims to maximize the margin between two classes while penalizing margin violations.": "یک ابرصفحه جداکننده یاد می‌گیرد که حاشیه بین دو کلاس را تا حد امکان بزرگ کند و هم‌زمان نقض حاشیه را جریمه کند.",
  "Uses Bayes' theorem with a conditional-independence assumption to calculate the posterior probability of each class.": "با استفاده از قضیه بیز و فرض استقلال شرطی، احتمال پسین هر کلاس را محاسبه می‌کند.",
  "Partitions observations into K clusters by alternating nearest-centroid assignment and centroid recomputation.": "با تکرار دو مرحله تخصیص نمونه‌ها به نزدیک‌ترین مرکز و محاسبه مجدد مراکز، داده‌ها را به K خوشه تقسیم می‌کند.",
  "Fits a linear relationship by minimizing the mean squared difference between predicted and observed target values.": "با کمینه کردن میانگین مربعات اختلاف مقدارهای پیش‌بینی‌شده و مقدارهای واقعی، یک رابطه خطی برازش می‌کند.",
  "A multi-layer perceptron learns nonlinear decision boundaries by composing weighted sums and activation functions. It is trained using backpropagation and gradient descent.": "پرسپترون چندلایه با ترکیب مجموع‌های وزن‌دار و توابع فعال‌ساز، مرزهای تصمیم غیرخطی را یاد می‌گیرد. آموزش آن با پس‌انتشار خطا و گرادیان کاهشی انجام می‌شود.",
  "Finds orthogonal directions of maximum variance and projects the centered data onto principal components.": "جهت‌های متعامدی را پیدا می‌کند که بیشترین واریانس داده را دارند و داده‌های مرکز‌شده را روی مؤلفه‌های اصلی فرافکنی می‌کند.",
  "Calculate the distance from the query point to every training point.": "فاصله نقطه ورودی تا تمام نقاط آموزشی را محاسبه کنید.",
  "Sort observations by distance.": "نمونه‌ها را بر اساس فاصله مرتب کنید.",
  "Select the K nearest neighbors.": "K همسایه نزدیک‌تر را انتخاب کنید.",
  "Use majority voting to determine the predicted class.": "با رأی‌گیری اکثریت، کلاس پیش‌بینی‌شده را تعیین کنید.",
  "Choose K initial centroids.": "K مرکز اولیه انتخاب کنید.",
  "Assign every observation to its nearest centroid.": "هر نمونه را به نزدیک‌ترین مرکز تخصیص دهید.",
  "Recalculate each centroid as the mean of its assigned observations.": "هر مرکز را با میانگین نمونه‌های تخصیص‌یافته به آن، دوباره محاسبه کنید.",
  "Calculate the covariance matrix.": "ماتریس کوواریانس را محاسبه کنید.",
  "Find eigenvalues and eigenvectors of the covariance matrix.": "مقدارهای ویژه و بردارهای ویژه ماتریس کوواریانس را محاسبه کنید.",
  "The first component captures the largest possible variance among linear directions.": "مؤلفه اول در میان تمام جهت‌های خطی، بیشترین واریانس ممکن را ثبت می‌کند.",
  "PCA is unsupervised and does not use class labels to choose components.": "PCA یک روش بدون نظارت است و برای انتخاب مؤلفه‌ها از برچسب کلاس استفاده نمی‌کند.",
  "Variance is not necessarily the same as class-separation quality.": "بیشتر بودن واریانس لزوماً به معنی جداسازی بهتر کلاس‌ها نیست.",
  "forward propagation, loss calculation, backpropagation, and gradient descent": "گذر رو به جلو، محاسبه خطا، پس‌انتشار و گرادیان کاهشی",
  "Evaluate candidate thresholds for each feature.": "آستانه‌های احتمالی را برای هر ویژگی بررسی کنید.",
  "Calculate the weighted Gini impurity after each possible split.": "ناخالصی جینی وزن‌دار را پس از هر تقسیم احتمالی محاسبه کنید.",
  "Choose the split with the largest impurity reduction.": "تقسیمی را انتخاب کنید که بیشترین کاهش ناخالصی را ایجاد می‌کند.",
  "Repeat recursively until the depth limit or a stopping condition is reached.": "این فرایند را به‌صورت بازگشتی تا رسیدن به حداکثر عمق یا یکی از شرط‌های توقف ادامه دهید.",
  "Assign each leaf the majority class of its training observations.": "کلاس اکثریت نمونه‌های آموزشی را به هر برگ اختصاص دهید.",
  "Produces axis-aligned decision boundaries.": "مرزهای تصمیمی موازی با محورهای ویژگی ایجاد می‌کند.",
  "Deep trees can overfit; limiting depth controls model complexity.": "درخت‌های عمیق ممکن است دچار بیش‌برازش شوند؛ محدود کردن عمق به کنترل پیچیدگی مدل کمک می‌کند.",
  "At each node, candidate thresholds are evaluated over the training observations; deeper trees create more nodes.": "در هر گره، آستانه‌های مختلف روی نمونه‌های آموزشی بررسی می‌شوند. درخت‌های عمیق‌تر گره‌های بیشتری ایجاد می‌کنند.",
  "Calculate class entropy before splitting.": "آنتروپی کلاس‌ها را پیش از تقسیم محاسبه کنید.",
  "Evaluate candidate feature thresholds and their information gain.": "آستانه‌های احتمالی ویژگی‌ها و بهره اطلاعات حاصل از آن‌ها را ارزیابی کنید.",
  "Calculate split information for each candidate.": "اطلاعات تقسیم را برای هر گزینه محاسبه کنید.",
  "Divide information gain by split information to obtain gain ratio.": "بهره اطلاعات را بر اطلاعات تقسیم تقسیم کنید تا نسبت بهره به دست آید.",
  "Choose the best split and continue recursively.": "بهترین تقسیم را انتخاب کنید و فرایند را به‌صورت بازگشتی ادامه دهید.",
  "Uses entropy and gain ratio as split criteria.": "برای انتخاب تقسیم از آنتروپی و نسبت بهره استفاده می‌کند.",
  "This visualizer uses a simplified continuous-feature, binary-split version.": "این ابزار از نسخه ساده‌شده‌ای استفاده می‌کند که ویژگی‌های پیوسته را با تقسیم‌های دودویی مدیریت می‌کند.",
  "Threshold search is repeated at each internal node; tree depth controls the number of recursive splits.": "جست‌وجوی آستانه در هر گره داخلی تکرار می‌شود. عمق درخت تعداد تقسیم‌های بازگشتی را کنترل می‌کند.",
  "Keep the training observations as the reference set.": "نمونه‌های آموزشی را به‌عنوان مجموعه مرجع نگه دارید.",
  "Distance is Euclidean in the current two-feature space.": "در فضای دوبعدی فعلی، فاصله از نوع اقلیدسی است.",
  "Feature scaling matters because distance is scale-sensitive.": "مقیاس ویژگی‌ها اهمیت دارد، زیرا محاسبه فاصله به مقیاس آن‌ها حساس است.",
  "A small K is sensitive to noise; a large K creates smoother boundaries.": "مقدار کوچک K به نویز حساس‌تر است؛ مقدار بزرگ‌تر K مرزهای تصمیم هموارتری ایجاد می‌کند.",
  "A direct query requires distances to all training observations: O(n) distance calculations, followed by sorting.": "برای هر پیش‌بینی مستقیم، فاصله تا تمام نمونه‌های آموزشی محاسبه و سپس نمونه‌ها مرتب می‌شوند؛ هزینه محاسبه فاصله از مرتبه O(n) است.",
  "Encode the two classes as -1 and +1.": "دو کلاس را با مقادیر ۱- و ۱+ کدگذاری کنید.",
  "Initialize the weight vector and bias.": "بردار وزن و بایاس را مقداردهی اولیه کنید.",
  "Calculate each observation's signed margin.": "حاشیه علامت‌دار هر نمونه را محاسبه کنید.",
  "Apply hinge-loss updates and L2 regularization.": "به‌روزرسانی‌های مبتنی بر زیان لولا و منظم‌سازی L2 را اعمال کنید.",
  "Evaluate the learned boundary on held-out observations.": "مرز یادگرفته‌شده را روی نمونه‌های ارزیابی‌شده بررسی کنید.",
  "This implementation is a binary linear SVM.": "این پیاده‌سازی از نوع SVM خطی و دودویی است.",
  "The separating boundary is linear; nonlinear kernels are not included.": "مرز جداسازی خطی است و هسته‌های غیرخطی در این پیاده‌سازی وجود ندارند.",
  "Regularization controls the trade-off between margin size and violations.": "منظم‌سازی تعادل میان اندازه حاشیه و میزان نقض آن را کنترل می‌کند.",
  "Training performs repeated passes over the training set for the configured number of epochs.": "آموزش، مجموعه داده را به تعداد دوره‌های تعیین‌شده چندین بار پیمایش می‌کند.",
  "Estimate prior probability for each class.": "احتمال پیشین هر کلاس را تخمین بزنید.",
  "Estimate each feature's mean and variance within each class.": "میانگین و واریانس هر ویژگی را در هر کلاس تخمین بزنید.",
  "Evaluate the Gaussian likelihood of the query features.": "درست‌نمایی گاوسی ویژگی‌های نمونه ورودی را محاسبه کنید.",
  "Combine likelihoods with class priors.": "درست‌نمایی‌ها را با احتمال‌های پیشین کلاس ترکیب کنید.",
  "Choose the class with the largest posterior score.": "کلاسی را انتخاب کنید که بیشترین امتیاز پسین را دارد.",
  "Features are treated as conditionally independent given the class.": "با معلوم بودن کلاس، ویژگی‌ها مستقل از یکدیگر فرض می‌شوند.",
  "Continuous features are modeled with Gaussian distributions.": "برای مدل‌سازی ویژگی‌های پیوسته از توزیع گاوسی استفاده می‌شود.",
  "The independence assumption is a simplification, not a requirement of real data.": "فرض استقلال یک ساده‌سازی برای مدل است و لزوماً در داده‌های واقعی برقرار نیست.",
  "Parameter estimation and prediction are linear in the number of observations and features.": "هزینه تخمین پارامترها و پیش‌بینی، نسبت به تعداد نمونه‌ها و ویژگی‌ها رشد خطی دارد.",
  "Repeat assignment and update until convergence or the iteration limit.": "مراحل تخصیص و به‌روزرسانی را تا همگرایی یا رسیدن به حداکثر تعداد تکرار ادامه دهید.",
  "Inspect cluster membership and within-cluster compactness.": "عضویت نمونه‌ها در خوشه‌ها و میزان فشردگی هر خوشه را بررسی کنید.",
  "Uses Euclidean distance and mean-based centroids.": "از فاصله اقلیدسی و مرکزهایی مبتنی بر میانگین استفاده می‌کند.",
  "The objective favors compact, roughly spherical clusters.": "تابع هدف، خوشه‌های فشرده و تقریباً کروی را ترجیح می‌دهد.",
  "The result can depend on initialization and the selected K.": "نتیجه می‌تواند به روش مقداردهی اولیه و مقدار انتخاب‌شده برای K وابسته باشد.",
  "Each iteration compares every observation with every centroid: O(n × K × iterations).": "در هر تکرار، هر نمونه با تمام مرکزها مقایسه می‌شود؛ مرتبه محاسباتی آن O(n × K × تعداد تکرارها) است.",
  "Initialize slope and intercept.": "شیب و عرض از مبدأ را مقداردهی اولیه کنید.",
  "Calculate predictions for all observations.": "مقدار پیش‌بینی‌شده را برای تمام نمونه‌ها محاسبه کنید.",
  "Calculate residuals and mean squared error.": "باقیمانده‌ها و میانگین مربعات خطا را محاسبه کنید.",
  "Compute gradients for slope and intercept.": "گرادیان‌های مربوط به شیب و عرض از مبدأ را محاسبه کنید.",
  "Update parameters with gradient descent and inspect the final fit.": "پارامترها را با گرادیان کاهشی به‌روزرسانی کنید و برازش نهایی را بررسی کنید.",
  "The model is a straight line in the current one-predictor view.": "در نمایش فعلی که یک متغیر پیش‌بین دارد، مدل به شکل یک خط مستقیم است.",
  "MSE penalizes large residuals more strongly.": "معیار MSE خطاهای بزرگ‌تر را با شدت بیشتری جریمه می‌کند.",
  "Gradient descent behavior depends on learning rate and feature scale.": "رفتار گرادیان کاهشی به نرخ یادگیری و مقیاس ویژگی‌ها وابسته است.",
  "Each epoch evaluates predictions and gradients over the training observations: O(n) per epoch.": "در هر دوره، پیش‌بینی‌ها و گرادیان‌ها برای تمام نمونه‌های آموزشی محاسبه می‌شوند؛ هزینه هر دوره از مرتبه O(n) است.",
  "Pass the input features through each layer using weights and biases.": "ویژگی‌های ورودی را با استفاده از وزن‌ها و بایاس‌ها از لایه‌های شبکه عبور دهید.",
  "Apply the selected activation function to each hidden layer.": "تابع فعال‌ساز انتخاب‌شده را روی خروجی هر لایه پنهان اعمال کنید.",
  "Calculate binary cross-entropy from the output probability and true class.": "آنتروپی متقاطع دودویی را با استفاده از احتمال خروجی و کلاس واقعی محاسبه کنید.",
  "Propagate gradients backward through the network using the chain rule.": "با استفاده از قاعده زنجیره‌ای، گرادیان‌ها را در شبکه به سمت عقب انتشار دهید.",
  "Update all weights and biases using gradient descent.": "تمام وزن‌ها و بایاس‌ها را با روش گرادیان کاهشی به‌روزرسانی کنید.",
  "This playground performs binary classification on two input features.": "این محیط با استفاده از دو ویژگی ورودی، دسته‌بندی دودویی انجام می‌دهد.",
  "All hidden layers are fully connected and share the selected activation function.": "تمام لایه‌های پنهان به‌صورت کامل به لایه بعدی متصل هستند و از تابع فعال‌ساز انتخاب‌شده استفاده می‌کنند.",
  "The training loss is measured on the full supplied dataset; there is no held-out test split in this compact implementation.": "خطای آموزش روی کل مجموعه‌داده محاسبه می‌شود؛ در این پیاده‌سازی ساده، بخشی جداگانه برای آزمون کنار گذاشته نمی‌شود.",
  "Each epoch performs a forward and backward pass for every sample; computation grows with the number of connections and observations.": "در هر دوره، برای هر نمونه یک گذر رو به جلو و یک گذر رو به عقب انجام می‌شود؛ هزینه محاسبات با تعداد اتصال‌ها و نمونه‌ها افزایش می‌یابد.",
  "Calculate the mean of each feature.": "میانگین هر ویژگی را محاسبه کنید.",
  "Center the observations by subtracting feature means.": "با کم کردن میانگین ویژگی‌ها از مقادیر آن‌ها، داده‌ها را مرکز‌سازی کنید.",
  "Project observations onto the first principal component and calculate explained variance.": "نمونه‌ها را روی مؤلفه اصلی اول فرافکنی کنید و واریانس تبیین‌شده را به دست آورید.",
  "For two features, covariance and eigendecomposition are inexpensive; projection is linear in the sample count.": "برای دو ویژگی، محاسبه کوواریانس و تجزیه مقادیر ویژه کم‌هزینه است؛ هزینه فرافکنی با تعداد نمونه‌ها به‌صورت خطی افزایش می‌یابد.",
  "Initialize centroids": "مراکز اولیه را تعیین کنید",
  "Each observation is assigned to its nearest centroid using Euclidean distance.": "هر نمونه با استفاده از فاصله اقلیدسی به نزدیک‌ترین مرکز خوشه تخصیص داده می‌شود.",
  "Recalculate every centroid as the arithmetic mean of its assigned observations.": "هر مرکز خوشه را با میانگین حسابی نمونه‌های تخصیص‌یافته به آن دوباره محاسبه کنید.",
  "K-Means converged": "الگوریتم K-Means همگرا شد",
  "The cluster assignments no longer change, or centroid movement is below the configured tolerance.": "تخصیص نمونه‌ها به خوشه‌ها دیگر تغییر نمی‌کند یا جابه‌جایی مراکز از آستانه تعیین‌شده کمتر شده است.",
  "K-Means groups observations by minimizing within-cluster squared distances.": "الگوریتم K-Means نمونه‌ها را با کمینه کردن مجموع فاصله‌های مربعی درون خوشه‌ها گروه‌بندی می‌کند.",
  "Prepare training data": "داده‌های آموزشی را آماده کنید",
  "Evaluate decision tree": "درخت تصمیم را ارزیابی کنید",
  "CART uses Gini impurity to select binary splits.": "الگوریتم CART برای انتخاب تقسیم‌های دودویی از معیار ناخالصی جینی استفاده می‌کند.",
  "C4.5 uses information gain ratio to select decision splits.": "الگوریتم C4.5 برای انتخاب تقسیم‌ها از نسبت بهره اطلاعات استفاده می‌کند.",
  "Select query point": "نقطه ورودی را انتخاب کنید",
  "Choose an unseen observation and calculate its distance to every training observation.": "یک نمونه مشاهده‌نشده را انتخاب کنید و فاصله آن را تا تمام نمونه‌های آموزشی محاسبه کنید.",
  "Classify query point": "نمونه ورودی را دسته‌بندی کنید",
  "KNN classifies an observation using the majority class of its nearest neighbors.": "الگوریتم KNN هر نمونه را بر اساس کلاس اکثریت در میان نزدیک‌ترین همسایه‌های آن دسته‌بندی می‌کند.",
  "Calculate class priors": "احتمال‌های پیشین کلاس‌ها را محاسبه کنید",
  "Estimate the prior probability of each class from the training data.": "احتمال پیشین هر کلاس را با استفاده از داده‌های آموزشی تخمین بزنید.",
  "Estimate Gaussian distributions": "توزیع‌های گاوسی را تخمین بزنید",
  "Calculate the mean and variance of each feature for every class.": "میانگین و واریانس هر ویژگی را برای تمام کلاس‌ها محاسبه کنید.",
  "Calculate posterior probabilities": "احتمال‌های پسین را محاسبه کنید",
  "Evaluate Naive Bayes": "الگوریتم Naive Bayes را ارزیابی کنید",
  "Gaussian Naive Bayes applies Bayes' theorem with conditionally independent Gaussian features.": "الگوریتم Gaussian Naive Bayes قضیه بیز را با فرض استقلال شرطی ویژگی‌هایی با توزیع گاوسی به کار می‌گیرد.",
  "SVM requires two classes": "الگوریتم SVM به دو کلاس نیاز دارد",
  "This educational implementation uses a binary linear SVM. Select a two-class dataset.": "این پیاده‌سازی آموزشی از SVM خطی دودویی استفاده می‌کند. یک مجموعه‌داده با دو کلاس انتخاب کنید.",
  "Binary linear SVM requires exactly two classes.": "SVM خطی دودویی دقیقاً به دو کلاس نیاز دارد.",
  "Initialize linear SVM": "مدل SVM خطی را مقداردهی اولیه کنید",
  "Initialize the separating hyperplane and prepare binary class labels.": "ابرصفحه جداکننده را مقداردهی اولیه کنید و برچسب‌های دودویی کلاس‌ها را آماده کنید.",
  "Update the weight vector using the hinge-loss objective and L2 regularization.": "بردار وزن را با استفاده از تابع زیان لولا و منظم‌سازی L2 به‌روزرسانی کنید.",
  "Evaluate the linear decision boundary on unseen observations.": "مرز تصمیم خطی را روی نمونه‌های مشاهده‌نشده ارزیابی کنید.",
  "Linear SVM learns a maximum-margin hyperplane using hinge loss and L2 regularization.": "الگوریتم Linear SVM با استفاده از زیان لولا و منظم‌سازی L2، ابرصفحه‌ای با حاشیه بیشینه یاد می‌گیرد.",
  "Initialize regression model": "مدل رگرسیون را مقداردهی اولیه کنید",
  "Start with a horizontal line at the mean target value.": "کار را با یک خط افقی در مقدار میانگین متغیر هدف آغاز کنید.",
  "Update slope and intercept using the gradients of mean squared error.": "شیب و عرض از مبدأ را با استفاده از گرادیان‌های میانگین مربعات خطا به‌روزرسانی کنید.",
  "Evaluate regression model": "مدل رگرسیون را ارزیابی کنید",
  "Measure the final prediction error and coefficient of determination.": "خطای نهایی پیش‌بینی و ضریب تعیین را محاسبه کنید.",
  "Linear regression learns a line by minimizing mean squared prediction error.": "رگرسیون خطی با کمینه کردن میانگین مربعات خطای پیش‌بینی، یک خط را یاد می‌گیرد.",
  "Subtract each feature's mean so the dataset is centered around the origin.": "میانگین هر ویژگی را از مقادیر آن کم کنید تا مرکز مجموعه‌داده روی مبدأ قرار بگیرد.",
  "Compute the covariance matrix to measure relationships between the two features.": "ماتریس کوواریانس را برای اندازه‌گیری رابطه بین دو ویژگی محاسبه کنید.",
  "Find the eigenvalues and eigenvectors of the covariance matrix. The first principal component has the largest eigenvalue.": "مقدارهای ویژه و بردارهای ویژه ماتریس کوواریانس را محاسبه کنید. مؤلفه اصلی اول بزرگ‌ترین مقدار ویژه را دارد.",
  "Project each centered observation onto the first principal component. This reduces the two-dimensional data to one dimension.": "هر نمونه مرکزسازی‌شده را روی مؤلفه اصلی اول فرافکنی کنید. با این کار داده دوبعدی به یک بعد کاهش می‌یابد.",
  "PCA transforms correlated features into orthogonal principal components ordered by explained variance.": "روش PCA ویژگی‌های هم‌بسته را به مؤلفه‌های اصلی متعامد تبدیل می‌کند که بر اساس واریانس تبیین‌شده مرتب شده‌اند.",

  "Evaluate SVM": "ارزیابی SVM",
  "Current training step": "گام فعلی آموزش",
  "The network is initialized. Advance one step to run forward propagation and backpropagation.": "شبکه مقداردهی اولیه شده است. برای اجرای گذر رو به جلو و پس‌انتشار خطا، یک گام جلو بروید.",
  "This view shows the exact weights and loss saved at epoch ": "در این بخش، وزن‌ها و مقدار خطای ثبت‌شده در دوره ",
  "Training samples": "نمونه‌های آموزشی",
  "Parameters": "پارامترها",
  "Activation": "تابع فعال‌ساز",
  "trainingSamples": "نمونه‌های آموزشی",
  "testingSamples": "نمونه‌های آزمون",
  "queryX": "مختصات X نمونه ورودی",
  "queryY": "مختصات Y نمونه ورودی",
  "neighborsFound": "تعداد همسایه‌های پیدا‌شده",
  "distance": "فاصله",
  "prediction": "پیش‌بینی",
  "actual": "مقدار واقعی",
  "correct": "پیش‌بینی درست",
  "classes": "تعداد کلاس‌ها",
  "prior": "احتمال پیشین",
  "meanX": "میانگین X",
  "meanY": "میانگین Y",
  "varianceX": "واریانس X",
  "varianceY": "واریانس Y",
  "testSamples": "نمونه‌های آزمون",
  "epoch": "دوره آموزش",
  "hingeLoss": "زیان لولا",
  "weightX": "وزن X",
  "weightY": "وزن Y",
  "accuracy": "دقت",
  "margin": "حاشیه",
  "weightNorm": "هنجار بردار وزن",
  "mse": "میانگین مربعات خطا",
  "rSquared": "ضریب تعیین",
  "slope": "شیب",
  "intercept": "عرض از مبدأ",
  "clusters": "تعداد خوشه‌ها",
  "inertia": "اینرسی خوشه‌ها",
  "iteration": "تکرار",
  "changedPoints": "نقاط تغییرکرده",
  "centroidMovement": "میزان جابه‌جایی مراکز",
  "eigenvalue1": "مقدار ویژه اول",
  "eigenvalue2": "مقدار ویژه دوم",
  "explainedVariance": "واریانس تبیین‌شده",
  "explainedVariance2": "واریانس تبیین‌شده دوم",
  "projectedDimensions": "ابعاد پس از فرافکنی",
  "originalDimensions": "ابعاد اولیه",
  "projectionMean": "میانگین فرافکنی",
  "covarianceXX": "کوواریانس X با X",
  "covarianceYY": "کوواریانس Y با Y",
  "depth": "عمق درخت",
  "splits": "تعداد تقسیم‌ها",
  "nodes": "تعداد گره‌ها",
  "outputUnits": "واحدهای خروجی",
  "hiddenLayers": "لایه‌های پنهان",
  "inputFeatures": "ویژگی‌های ورودی",
  "points": "نقطه",
  "Epoch ": "دوره ",
  "First step": "گام اول",
  "Previous step": "گام قبلی",
  "Next step": "گام بعدی",
  "Last step": "گام آخر",
  "Execution timeline": "خط زمان اجرا",
  "Point": "نقطه",
  "Input": "ورودی",
  "Output": "خروجی",
  "Hidden": "پنهان",
  "Connection weight": "وزن اتصال",
  "Network architecture and live weights": "معماری شبکه عصبی و وزن‌های لحظه‌ای",
  "Connection labels and thickness represent the current weights and update at every epoch.": "برچسب‌ها و ضخامت اتصال‌ها نشان‌دهنده وزن‌های فعلی هستند و در هر دوره آموزش به‌روزرسانی می‌شوند.",
  "Cyan: positive weights": "فیروزه‌ای: وزن‌های مثبت",
  "Purple: negative weights": "بنفش: وزن‌های منفی",
  "The tree has not been constructed yet.": "درخت هنوز ساخته نشده است.",
  "Connected decision tree": "درخت تصمیم متصل",
  "Decision node": "گره تصمیم",
  "Leaf prediction": "پیش‌بینی برگ",
  "Yes": "بله",
  "No": "خیر",
  
  "Training timeline": "خط زمان آموزش",
  "Activation function": "تابع فعال‌ساز",
  "Hidden layer configuration": "تنظیم لایه‌های پنهان",
  "Scrollable neural network architecture": "معماری شبکه عصبی قابل پیمایش",
  "The output changes as you move through the training history.": "با حرکت در تاریخچه آموزش، خروجی مدل تغییر می‌کند.",

};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const LANGUAGE_STORAGE_KEY = "ml-visualizer-language";
const LANGUAGE_CHANGE_EVENT = "ml-visualizer-language-change";
let fallbackLanguage: Language = "en";

function getLanguageSnapshot(): Language {
  try {
    return window.localStorage.getItem(LANGUAGE_STORAGE_KEY) === "fa" ? "fa" : "en";
  } catch {
    return fallbackLanguage;
  }
}

function getServerLanguageSnapshot(): Language {
  return "en";
}

function subscribeToLanguage(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(LANGUAGE_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(LANGUAGE_CHANGE_EVENT, onChange);
  };
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(
    subscribeToLanguage,
    getLanguageSnapshot,
    getServerLanguageSnapshot,
  );

  const setLanguage = useCallback((nextLanguage: Language) => {
    fallbackLanguage = nextLanguage;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLanguage);
    } catch {
      // The preference remains active for this session if storage is blocked.
    }
    window.dispatchEvent(new Event(LANGUAGE_CHANGE_EVENT));
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
  }, [language]);
  const value = useMemo<LanguageContextValue>(() => ({
    language,
    setLanguage,
    t: (value: string) => {
      if (language !== "fa") return value;
      const exact = fa[value];
      if (exact) return exact;
      const metricLabels: Record<string, string> = {
        "training samples": "نمونه‌های آموزشی",
        "testing samples": "نمونه‌های آزمون",
        "query x": "مختصات X نمونه ورودی",
        "query y": "مختصات Y نمونه ورودی",
        "neighbors found": "تعداد همسایه‌های پیدا‌شده",
        "distance": "فاصله",
        "prediction": "پیش‌بینی",
        "actual": "مقدار واقعی",
        "correct": "پیش‌بینی درست",
        "classes": "تعداد کلاس‌ها",
        "mean x": "میانگین X",
        "mean y": "میانگین Y",
        "variance x": "واریانس X",
        "variance y": "واریانس Y",
        "test samples": "نمونه‌های آزمون",
        "hinge loss": "زیان لولا",
        "weight x": "وزن X",
        "weight y": "وزن Y",
        "accuracy": "دقت",
        "margin": "حاشیه",
        "weight norm": "هنجار بردار وزن",
        "mse": "میانگین مربعات خطا",
        "rsquared": "ضریب تعیین",
        "slope": "شیب",
        "intercept": "عرض از مبدأ",
        "clusters": "تعداد خوشه‌ها",
        "inertia": "اینرسی خوشه‌ها",
        "iteration": "تکرار",
        "changed points": "نقاط تغییرکرده",
        "centroid movement": "میزان جابه‌جایی مراکز",
        "eigenvalue1": "مقدار ویژه اول",
        "eigenvalue2": "مقدار ویژه دوم",
        "explained variance": "واریانس تبیین‌شده",
        "explained variance2": "واریانس تبیین‌شده دوم",
        "projected dimensions": "ابعاد پس از فرافکنی",
        "original dimensions": "ابعاد اولیه",
        "projection mean": "میانگین فرافکنی",
        "covariance x x": "کوواریانس X با X",
        "covariance x y": "کوواریانس XY",
        "covariance y y": "کوواریانس Y با Y",
        "depth": "عمق درخت",
        "splits": "تعداد تقسیم‌ها",
        "nodes": "تعداد گره‌ها",
        "output units": "واحدهای خروجی",
        "hidden layers": "لایه‌های پنهان",
        "input features": "ویژگی‌های ورودی",
      };
      const metricLabel = metricLabels[value.toLowerCase()];
      if (metricLabel) return metricLabel;
      const ordinal = value.match(/^The (\d+)(?:st|nd|rd|th) nearest observation is (.+)\.$/);
      if (ordinal) return `نمونه ${ordinal[2]} نزدیک‌ترین نمونه در رتبه ${ordinal[1]} است.`;
      const neighbor = value.match(/^Neighbor (\d+)$/);
      if (neighbor) return `همسایه ${neighbor[1]}`;
      const point = value.match(/^Point (\d+), distance ([\d.eE+-]+), class (-?\d+)$/);
      if (point) return `نقطه ${point[1]}، فاصله ${point[2]}، کلاس ${point[3]}`;
      const prior = value.match(/^Prior: ([\d.eE+-]+)$/);
      if (prior) return `احتمال پیشین: ${prior[1]}`;
      const posterior = value.match(/^Log posterior: ([\d.eE+-]+)$/);
      if (posterior) return `لگاریتم احتمال پسین: ${posterior[1]}`;
      const classLabel = value.match(/^Class (-?\d+)$/);
      if (classLabel) return `کلاس ${classLabel[1]}`;
      const kmeansInit = value.match(/^Initialize (\d+) centroids using (K-Means\+\+|random initialization)\.$/);
      if (kmeansInit) return `تعداد ${kmeansInit[1]} مرکز اولیه با روش ${kmeansInit[2] === "random initialization" ? "مقداردهی اولیه تصادفی" : "K-Means++"} انتخاب کنید.`;
      const iteration = value.match(/^(Assign points|Update centroids) — iteration (\d+)$/);
      if (iteration) return `${iteration[1] === "Assign points" ? "تخصیص نقاط" : "به‌روزرسانی مراکز"} — تکرار ${iteration[2]}`;
      const neighborStep = value.match(/^Find nearest neighbor (\d+)$/);
      if (neighborStep) return `یافتن همسایه نزدیک شماره ${neighborStep[1]}`;
      const splitTitle = value.match(/^Create decision split (\d+)$/);
      if (splitTitle) return `ایجاد تقسیم شماره ${splitTitle[1]} در درخت تصمیم`;
      const dataSplit = value.match(/^Split the dataset into (\d+) training and (\d+) testing observations\.$/);
      if (dataSplit) return `مجموعه‌داده به ${dataSplit[1]} نمونه آموزشی و ${dataSplit[2]} نمونه آزمون تقسیم شد.`;
      const featureSplit = value.match(/^Split on feature ([XY]) at ([\d.eE+-]+)\.$/);
      if (featureSplit) return `تقسیم بر اساس ویژگی ${featureSplit[1]} در آستانه ${featureSplit[2]} انجام شد.`;
      const treeScore = value.match(/^The tree classifies the held-out observations with ([\d.]+)% accuracy\.$/);
      if (treeScore) return `درخت، نمونه‌های کنارگذاشته‌شده را با دقت ${treeScore[1]}٪ دسته‌بندی می‌کند.`;
      const majority = value.match(/^Majority voting predicts class (-?\d+)\. Actual class: (-?\d+)\.$/);
      if (majority) return `رأی‌گیری اکثریت، کلاس ${majority[1]} را پیش‌بینی می‌کند. کلاس واقعی: ${majority[2]}.`;
      const posteriorPrediction = value.match(/^The maximum posterior score predicts class (-?\d+) for the selected observation\.$/);
      if (posteriorPrediction) return `بیشترین امتیاز پسین، کلاس ${posteriorPrediction[1]} را برای نمونه انتخاب‌شده پیش‌بینی می‌کند.`;
      const accuracy = value.match(/^Classification accuracy on the test set is ([\d.]+)%\.$/);
      if (accuracy) return `دقت دسته‌بندی روی مجموعه آزمون ${accuracy[1]}٪ است.`;
      const epochTitle = value.match(/^(Optimize margin|Gradient descent) — epoch (\d+)$/);
      if (epochTitle) return `${epochTitle[1] === "Optimize margin" ? "بهینه‌سازی حاشیه" : "گرادیان کاهشی"} — دوره ${epochTitle[2]}`;
      const gaussianStats = value.match(/^μ=\(([-\d.]+), ([-\d.]+)\), σ²=\(([-\d.]+), ([-\d.]+)\)$/);
      if (gaussianStats) return `میانگین: (${gaussianStats[1]}، ${gaussianStats[2]})؛ واریانس: (${gaussianStats[3]}، ${gaussianStats[4]})`;
      const epoch = value.match(/^Epoch (\d+): (.+)$/);
      if (epoch) return `دوره ${epoch[1]}: ${fa[epoch[2]] ?? epoch[2]}`;
      return value;
    },
  }), [language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}
