import type { AlgorithmName } from "@/lib/algorithms/types";

export const algorithmGroups = [
    {
        name: "Classification",
        algorithms: [
            "CART",
            "C4.5",
            "KNN",
            "SVM",
            "Naive Bayes",
            "Neural Network",
        ],
    },
    { name: "Clustering", algorithms: ["K-Means"] },
    { name: "Regression", algorithms: ["Linear Regression"] },
    { name: "Dimensionality Reduction", algorithms: ["PCA"] },
];
export const datasets = [
    { name: "blobs", label: "Blobs", description: "Gaussian clusters" },
    { name: "moons", label: "Moons", description: "Nonlinear separation" },
    { name: "circles", label: "Circles", description: "Concentric rings" },
    { name: "spiral", label: "Spiral", description: "Interlocking spirals" },
    { name: "linear", label: "Linear", description: "Linear separation" },
    { name: "xor", label: "XOR", description: "Exclusive OR" },
    {
        name: "linear-regression",
        label: "Regression",
        description: "Continuous linear target",
    },
] as const;
export const classificationAlgorithms: AlgorithmName[] = [
    "CART",
    "C4.5",
    "KNN",
    "SVM",
    "Naive Bayes",
];
export const algorithmGuides: Record<
    AlgorithmName,
    {
        idea: string;
        mechanics: string[];
        assumptions: string[];
        complexity: string;
    }
> = {
    CART: {
        idea: "Builds a binary decision tree by repeatedly selecting the feature threshold that produces the purest child nodes. This implementation uses Gini impurity.",
        mechanics: [
            "Evaluate candidate thresholds for each feature.",
            "Calculate the weighted Gini impurity after each possible split.",
            "Choose the split with the largest impurity reduction.",
            "Repeat recursively until the depth limit or a stopping condition is reached.",
            "Assign each leaf the majority class of its training observations.",
        ],
        assumptions: [
            "Produces axis-aligned decision boundaries.",
            "Deep trees can overfit; limiting depth controls model complexity.",
        ],
        complexity:
            "At each node, candidate thresholds are evaluated over the training observations; deeper trees create more nodes.",
    },
    "C4.5": {
        idea: "A decision-tree learner that chooses splits using information gain ratio, reducing the bias of information gain toward attributes with many possible values.",
        mechanics: [
            "Calculate class entropy before splitting.",
            "Evaluate candidate feature thresholds and their information gain.",
            "Calculate split information for each candidate.",
            "Divide information gain by split information to obtain gain ratio.",
            "Choose the best split and continue recursively.",
        ],
        assumptions: [
            "Uses entropy and gain ratio as split criteria.",
            "This visualizer uses a simplified continuous-feature, binary-split version.",
        ],
        complexity:
            "Threshold search is repeated at each internal node; tree depth controls the number of recursive splits.",
    },
    KNN: {
        idea: "A lazy, instance-based method. It predicts a query point from the labels of its nearest training observations.",
        mechanics: [
            "Keep the training observations as the reference set.",
            "Calculate the distance from the query point to every training point.",
            "Sort observations by distance.",
            "Select the K nearest neighbors.",
            "Use majority voting to determine the predicted class.",
        ],
        assumptions: [
            "Distance is Euclidean in the current two-feature space.",
            "Feature scaling matters because distance is scale-sensitive.",
            "A small K is sensitive to noise; a large K creates smoother boundaries.",
        ],
        complexity:
            "A direct query requires distances to all training observations: O(n) distance calculations, followed by sorting.",
    },
    SVM: {
        idea: "Learns a separating hyperplane that aims to maximize the margin between two classes while penalizing margin violations.",
        mechanics: [
            "Encode the two classes as -1 and +1.",
            "Initialize the weight vector and bias.",
            "Calculate each observation's signed margin.",
            "Apply hinge-loss updates and L2 regularization.",
            "Evaluate the learned boundary on held-out observations.",
        ],
        assumptions: [
            "This implementation is a binary linear SVM.",
            "The separating boundary is linear; nonlinear kernels are not included.",
            "Regularization controls the trade-off between margin size and violations.",
        ],
        complexity:
            "Training performs repeated passes over the training set for the configured number of epochs.",
    },
    "Naive Bayes": {
        idea: "Uses Bayes' theorem with a conditional-independence assumption to calculate the posterior probability of each class.",
        mechanics: [
            "Estimate prior probability for each class.",
            "Estimate each feature's mean and variance within each class.",
            "Evaluate the Gaussian likelihood of the query features.",
            "Combine likelihoods with class priors.",
            "Choose the class with the largest posterior score.",
        ],
        assumptions: [
            "Features are treated as conditionally independent given the class.",
            "Continuous features are modeled with Gaussian distributions.",
            "The independence assumption is a simplification, not a requirement of real data.",
        ],
        complexity:
            "Parameter estimation and prediction are linear in the number of observations and features.",
    },
    "K-Means": {
        idea: "Partitions observations into K clusters by alternating nearest-centroid assignment and centroid recomputation.",
        mechanics: [
            "Choose K initial centroids.",
            "Assign every observation to its nearest centroid.",
            "Recalculate each centroid as the mean of its assigned observations.",
            "Repeat assignment and update until convergence or the iteration limit.",
            "Inspect cluster membership and within-cluster compactness.",
        ],
        assumptions: [
            "Uses Euclidean distance and mean-based centroids.",
            "The objective favors compact, roughly spherical clusters.",
            "The result can depend on initialization and the selected K.",
        ],
        complexity:
            "Each iteration compares every observation with every centroid: O(n × K × iterations).",
    },
    "Linear Regression": {
        idea: "Fits a linear relationship by minimizing the mean squared difference between predicted and observed target values.",
        mechanics: [
            "Initialize slope and intercept.",
            "Calculate predictions for all observations.",
            "Calculate residuals and mean squared error.",
            "Compute gradients for slope and intercept.",
            "Update parameters with gradient descent and inspect the final fit.",
        ],
        assumptions: [
            "The model is a straight line in the current one-predictor view.",
            "MSE penalizes large residuals more strongly.",
            "Gradient descent behavior depends on learning rate and feature scale.",
        ],
        complexity:
            "Each epoch evaluates predictions and gradients over the training observations: O(n) per epoch.",
    },
    "Neural Network": {
        idea: "A multi-layer perceptron learns nonlinear decision boundaries by composing weighted sums and activation functions. It is trained using backpropagation and gradient descent.",
        mechanics: [
            "Pass the input features through each layer using weights and biases.",
            "Apply the selected activation function to each hidden layer.",
            "Calculate binary cross-entropy from the output probability and true class.",
            "Propagate gradients backward through the network using the chain rule.",
            "Update all weights and biases using gradient descent.",
        ],
        assumptions: [
            "This playground performs binary classification on two input features.",
            "All hidden layers are fully connected and share the selected activation function.",
            "The training loss is measured on the full supplied dataset; there is no held-out test split in this compact implementation.",
        ],
        complexity:
            "Each epoch performs a forward and backward pass for every sample; computation grows with the number of connections and observations.",
    },
    PCA: {
        idea: "Finds orthogonal directions of maximum variance and projects the centered data onto principal components.",
        mechanics: [
            "Calculate the mean of each feature.",
            "Center the observations by subtracting feature means.",
            "Calculate the covariance matrix.",
            "Find eigenvalues and eigenvectors of the covariance matrix.",
            "Project observations onto the first principal component and calculate explained variance.",
        ],
        assumptions: [
            "PCA is unsupervised and does not use class labels to choose components.",
            "The first component captures the largest possible variance among linear directions.",
            "Variance is not necessarily the same as class-separation quality.",
        ],
        complexity:
            "For two features, covariance and eigendecomposition are inexpensive; projection is linear in the sample count.",
    },
};
