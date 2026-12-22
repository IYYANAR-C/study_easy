export const INITIAL_USER = {
  id: 'usr-maya',
  name: 'Maya Patel',
  email: 'maya.patel@university.edu',
  role: 'Computer Science · Junior',
  avatarInitials: 'MP',
  streakDays: 12,
  weeklyGoalHours: 14,
  completedHours: 11.5,
  plan: 'Pro Student',
};

export const INITIAL_DOCUMENTS = [
  {
    id: 'doc-neural-networks',
    title: 'Introduction to Neural Networks.pdf',
    subject: 'Machine Learning',
    author: 'Prof. Hannah Brooks',
    pages: 4,
    totalOriginalPages: 42,
    size: '4.8 MB',
    uploadedAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    lastOpenedAt: new Date(Date.now() - 35 * 60 * 1000).toISOString(),
    status: 'ready',
    progress: 78,
    accent: 'from-violet-500 to-purple-700',
    tags: ['Deep Learning', 'Exam Prep', 'Ch. 1–4'],
    summary: {
      overview:
        'This lecture packet introduces the mathematical and conceptual foundations of artificial neural networks—starting from the biological inspiration of neurons to perceptrons, activation functions, backpropagation, and gradient descent optimization.',
      keyTakeaways: [
        'A single perceptron computes a weighted sum of inputs plus a bias term, passed through a nonlinear activation function.',
        'Without nonlinear activations such as ReLU, Sigmoid, or GELU, stacking multiple layers collapses mathematically into a single linear transformation.',
        'Backpropagation applies the chain rule of calculus efficiently from output to input to compute exact weight gradients.',
        'Stochastic Gradient Descent (SGD) and Adam balance convergence speed, stability, and generalization across mini-batches.',
        'Regularization techniques—including dropout, L2 weight decay, and early stopping—prevent models from memorizing training noise.',
      ],
      glossary: [
        {
          term: 'Activation Function',
          definition: 'A nonlinear mapping applied to a neuron’s pre-activation score so the network can approximate complex, non-linear decision boundaries.',
        },
        {
          term: 'Backpropagation',
          definition: 'Reverse-mode automatic differentiation that computes the partial derivative of the loss with respect to every trainable parameter.',
        },
        {
          term: 'Learning Rate (η)',
          definition: 'A hyperparameter scaling the step size taken in the opposite direction of the gradient during each parameter update.',
        },
        {
          term: 'Vanishing Gradient',
          definition: 'A failure mode where repeated multiplication of small derivatives shrinks early-layer gradients toward zero, stalling learning.',
        },
      ],
      sections: [
        {
          heading: '1. From Biological Neurons to Perceptrons',
          content:
            'Biological neurons aggregate electrical signals across dendrites and fire when a threshold is exceeded. Frank Rosenblatt formalized this intuition in the perceptron, where each input feature xᵢ is scaled by a learnable weight wᵢ, summed with a bias b, and passed through a threshold or smooth activation.',
        },
        {
          heading: '2. Why Depth Needs Nonlinearity',
          content:
            'Deep architectures learn hierarchical representations: early layers detect edges or basic patterns, while deeper layers combine them into semantic concepts. Nonlinear activations like ReLU preserve strong gradients for positive inputs and enable universal function approximation.',
        },
        {
          heading: '3. Training via Gradient Descent',
          content:
            'Given a differentiable loss function L(ŷ, y), training iteratively nudges weights downhill along the negative gradient. Mini-batch updates offer a practical sweet spot between noisy single-sample steps and costly full-dataset computations.',
        },
      ],
    },
    contentPages: [
      {
        page: 1,
        chapter: 'Chapter 1 · Foundations',
        title: 'Perceptrons & Forward Propagation',
        paragraphs: [
          'Artificial neural networks are parameterized function approximators inspired by biological information processing. At the core of every dense layer lies the artificial neuron, which computes a weighted combination of its inputs plus a bias term before applying a nonlinear activation function.',
          'Formally, for an input vector x ∈ ℝⁿ, weight vector w ∈ ℝⁿ, and scalar bias b, the pre-activation score is z = wᵀx + b, and the neuron output is a = σ(z). Stacking multiple neurons in parallel creates a layer, and chaining layers forms a multi-layer perceptron (MLP).',
          'Forward propagation transforms raw data—such as pixel intensities, word embeddings, or tabular features—into progressively more abstract representations. Because each layer matrix-multiplies its input tensor, modern GPUs can evaluate millions of neurons simultaneously.',
        ],
        highlightNote: 'Key formula: a⁽ˡ⁾ = σ(W⁽ˡ⁾ a⁽ˡ⁻¹⁾ + b⁽ˡ⁾)',
      },
      {
        page: 2,
        chapter: 'Chapter 2 · Nonlinearity',
        title: 'Activation Functions & Expressive Power',
        paragraphs: [
          'If every neuron used the identity function σ(z) = z, a 100-layer network would remain mathematically equivalent to a single linear matrix multiplication. Nonlinear activations unlock universal approximation: even a wide two-layer network can fit arbitrary continuous functions on compact domains.',
          'ReLU (Rectified Linear Unit), defined as f(z) = max(0, z), became the default choice in deep learning because it is computationally trivial and avoids saturation for positive inputs. Variants like Leaky ReLU, SiLU, and GELU smooth out the transition near zero to preserve gradient flow.',
          'At the output layer, the activation matches the task: Softmax turns logits into class probabilities for multi-class classification, Sigmoid outputs a single probability for binary labels, and a linear output supports continuous regression.',
        ],
        highlightNote: 'ReLU mitigates vanishing gradients compared to Sigmoid and Tanh in deep stacks.',
      },
      {
        page: 3,
        chapter: 'Chapter 3 · Optimization',
        title: 'Backpropagation & Gradient Descent',
        paragraphs: [
          'Training a neural network requires measuring error with a loss function—such as cross-entropy for classification or mean squared error for regression—and adjusting weights to reduce that error. Backpropagation computes these adjustments efficiently via the chain rule.',
          'Starting at the final loss scalar, backpropagation caches intermediate activations from the forward pass and propagates sensitivity terms δ⁽ˡ⁾ backward layer by layer. Each weight matrix gradient is simply the outer product of its layer sensitivity and the incoming activations.',
          'Optimizers like Adam combine momentum (exponential moving average of past gradients) with adaptive per-parameter learning rates, allowing faster convergence on ill-conditioned loss landscapes than vanilla Stochastic Gradient Descent.',
        ],
        highlightNote: 'Update rule: W ← W − η · ∇W L(W)',
      },
      {
        page: 4,
        chapter: 'Chapter 4 · Generalization',
        title: 'Regularization, Dropout & Overfitting',
        paragraphs: [
          'High-capacity neural networks can easily memorize training examples instead of learning patterns that generalize to unseen test data. This phenomenon, known as overfitting, manifests as falling training loss alongside rising validation loss.',
          'Dropout randomly zeroes a fraction p of neuron activations during each training step, forcing the network to distribute information redundantly across pathways. Combined with L2 weight decay, data augmentation, and early stopping, regularization keeps models robust.',
          'Always reserve an independent validation split to tune learning rates, layer widths, and regularization strengths. Only evaluate on the held-out test set once the architecture and hyperparameters are frozen.',
        ],
        highlightNote: 'Monitor validation loss closely to detect the inflection point for early stopping.',
      },
    ],
  },
  {
    id: 'doc-cognitive-psych',
    title: 'Cognitive Psychology & Memory.pdf',
    subject: 'Psychology',
    author: 'Dr. David Alvarez',
    pages: 3,
    totalOriginalPages: 28,
    size: '3.2 MB',
    uploadedAt: new Date(Date.now() - 26 * 3600 * 1000).toISOString(),
    lastOpenedAt: new Date(Date.now() - 6 * 3600 * 1000).toISOString(),
    status: 'ready',
    progress: 54,
    accent: 'from-fuchsia-500 to-purple-600',
    tags: ['Memory', 'Cognition', 'Lecture 6'],
    summary: {
      overview:
        'An evidence-based review of how human memory encodes, consolidates, and retrieves information—highlighting working memory limits, active recall, and spaced repetition strategies for durable learning.',
      keyTakeaways: [
        'Working memory holds roughly 4±1 chunks of information at once, making chunking essential for complex study topics.',
        'Long-term memory consolidation relies heavily on deep semantic encoding and sleep-dependent hippocampal replay.',
        'The spacing effect demonstrates that distributed practice outperforms massed cramming for long-term retention.',
        'Testing effect (active recall) strengthens retrieval pathways far more effectively than passive re-reading or highlighting.',
      ],
      glossary: [
        {
          term: 'Chunking',
          definition: 'Grouping individual pieces of information into larger meaningful units to expand effective working memory capacity.',
        },
        {
          term: 'Spacing Effect',
          definition: 'The cognitive finding that retention improves when study sessions are spread out over increasing intervals.',
        },
        {
          term: 'Elaborative Rehearsal',
          definition: 'Linking new concepts to prior knowledge and personal examples rather than repeating them verbatim.',
        },
      ],
      sections: [
        {
          heading: '1. Atkinson–Shiffrin Multi-Store Model',
          content:
            'Information flows from fleeting sensory registers into short-term working memory, and—through attention and elaborative rehearsal—into durable long-term storage.',
        },
        {
          heading: '2. Retrieval Practice & Desirable Difficulty',
          content:
            'Effortful retrieval during quizzes or flashcards signals to the brain that a memory trace is valuable, slowing Ebbinghaus forgetting curves dramatically.',
        },
      ],
    },
    contentPages: [
      {
        page: 1,
        chapter: 'Section 1 · Architecture',
        title: 'Sensory, Working & Long-Term Memory',
        paragraphs: [
          'Human memory is not a single unified tape recorder; rather, it consists of interacting subsystems operating on vastly different timescales. Sensory memory holds visual and auditory impressions for fractions of a second so attention can selectively filter relevant cues.',
          'Working memory acts as the brain’s active scratchpad. Modern estimates suggest we can maintain roughly four meaningful chunks concurrently without rehearsal. When complex PDFs overload this bottleneck, comprehension breaks down rapidly.',
          'Long-term memory possesses immense capacity and divides into explicit (declarative facts and episodes) and implicit (procedural skills and priming) stores.',
        ],
        highlightNote: 'Chunking compresses raw details into retrievable schemas.',
      },
      {
        page: 2,
        chapter: 'Section 2 · Encoding',
        title: 'Levels of Processing & Semantic Links',
        paragraphs: [
          'Craik and Lockhart proposed that memory durability depends on processing depth. Shallow processing focuses on surface appearance or sound, whereas deep processing analyzes meaning, causal relationships, and contrast with prior knowledge.',
          'Generating self-explanations while reading forces deep semantic engagement. Asking “why does this step follow?” transforms passive scanning into active schema construction.',
          'Visual imagery and concept maps further strengthen encoding through dual coding—creating both verbal and spatial retrieval cues.',
        ],
        highlightNote: 'Dual coding combines verbal definitions with visual mind maps.',
      },
      {
        page: 3,
        chapter: 'Section 3 · Retention',
        title: 'The Forgetting Curve & Spaced Recall',
        paragraphs: [
          'Hermann Ebbinghaus showed that memory decays exponentially after initial exposure unless reinforced. However, each well-timed review flattens the decay slope, making subsequent recall intervals progressively longer.',
          'Passive highlighting creates an illusion of competence because familiar text looks easy to recognize. Active recall—closing the book and retrieving the answer from scratch—builds resilient neural pathways.',
          'Pairing spaced flashcards with sleep consolidation yields up to 2–3× better exam performance per hour invested compared to late-night cramming.',
        ],
        highlightNote: 'Optimal review happens right before you are about to forget.',
      },
    ],
  },
  {
    id: 'doc-modern-economics',
    title: 'Macroeconomics Policy Notes.pdf',
    subject: 'Economics',
    author: 'Prof. Samuel Okafor',
    pages: 3,
    totalOriginalPages: 34,
    size: '2.9 MB',
    uploadedAt: new Date(Date.now() - 4 * 24 * 3600 * 1000).toISOString(),
    lastOpenedAt: new Date(Date.now() - 2 * 24 * 3600 * 1000).toISOString(),
    status: 'ready',
    progress: 91,
    accent: 'from-indigo-500 to-violet-700',
    tags: ['Monetary Policy', 'GDP', 'Midterm'],
    summary: {
      overview:
        'A concise synthesis of fiscal and monetary policy tools used to stabilize business cycles, curb inflation, and sustain long-run economic growth.',
      keyTakeaways: [
        'GDP aggregates consumption, investment, government spending, and net exports (Y = C + I + G + NX).',
        'Central banks adjust short-term interest rates to balance price stability against maximum employment.',
        'Fiscal multipliers quantify how strongly an initial government spending change amplifies total aggregate demand.',
        'Supply shocks create policy trade-offs because tightening demand lowers inflation at the cost of higher unemployment.',
      ],
      glossary: [
        {
          term: 'Fiscal Multiplier',
          definition: 'The ratio of total change in real GDP resulting from an autonomous change in government spending or taxation.',
        },
        {
          term: 'Stagflation',
          definition: 'A simultaneous combination of stagnant economic output, elevated unemployment, and persistent inflation.',
        },
      ],
      sections: [
        {
          heading: '1. Aggregate Demand & Supply',
          content:
            'Short-run output fluctuations arise when aggregate demand shifts faster than sticky wages and prices can adjust.',
        },
        {
          heading: '2. Monetary Transmission',
          content:
            'Policy rate hikes raise borrowing costs, cool housing and business investment, appreciate currency, and moderate price pressures with a lag.',
        },
      ],
    },
    contentPages: [
      {
        page: 1,
        chapter: 'Part 1 · National Accounts',
        title: 'Measuring Output & Inflation',
        paragraphs: [
          'Gross Domestic Product (GDP) measures the market value of all final goods and services produced within a country over a given period. Economists distinguish nominal GDP (valued at current prices) from real GDP (adjusted for inflation using a base-year price index).',
          'Inflation erodes purchasing power and complicates long-term investment contracts. Central banks typically monitor both headline Consumer Price Index (CPI) and core inflation, which strips out volatile food and energy components.',
          'Unemployment indicators complement GDP by capturing labor market slack across cyclical, frictional, and structural categories.',
        ],
        highlightNote: 'Y = C + I + G + (X − M)',
      },
      {
        page: 2,
        chapter: 'Part 2 · Monetary Tools',
        title: 'Central Banks & Interest Rates',
        paragraphs: [
          'Through open market operations and interest paid on bank reserves, central banks steer overnight interbank rates toward a policy target. Higher real interest rates increase the opportunity cost of spending and incentivize saving.',
          'Monetary policy acts with “long and variable lags,” often requiring 4 to 6 quarters before full effects ripple through consumer demand and inflation expectations.',
          'Credible central bank communication anchors inflation expectations so temporary price spikes do not trigger wage-price spirals.',
        ],
        highlightNote: 'Lower rates stimulate investment; higher rates cool demand.',
      },
      {
        page: 3,
        chapter: 'Part 3 · Fiscal Action',
        title: 'Government Budgets & Multipliers',
        paragraphs: [
          'Fiscal policy alters taxation and public expenditure directly. During deep recessions when interest rates hit the effective lower bound, fiscal stimulus can directly substitute for weak private demand.',
          'Automatic stabilizers—such as progressive income taxes and unemployment insurance—cushion economic downturns automatically without requiring new legislation.',
          'Long-run debt sustainability depends on the gap between real borrowing interest rates (r) and real GDP growth (g).',
        ],
        highlightNote: 'Automatic stabilizers respond faster than discretionary bills.',
      },
    ],
  },
  {
    id: 'doc-organic-chem',
    title: 'Organic Chemistry Reactions.pdf',
    subject: 'Chemistry',
    author: 'Dr. Nina Chen',
    pages: 2,
    totalOriginalPages: 56,
    size: '6.4 MB',
    uploadedAt: new Date(Date.now() - 55 * 60 * 1000).toISOString(),
    lastOpenedAt: new Date(Date.now() - 55 * 60 * 1000).toISOString(),
    status: 'processing',
    progress: 12,
    accent: 'from-purple-500 to-indigo-600',
    tags: ['Mechanisms', 'SN1/SN2'],
    summary: {
      overview:
        'Summary extraction is currently running. Key mechanisms including SN1, SN2, E1, and E2 reactions are indexed and ready for quick review.',
      keyTakeaways: [
        'SN2 proceeds in a single concerted step with inversion of stereochemistry and favors primary substrates.',
        'SN1 forms a carbocation intermediate, allowing rearrangement and racemic product mixtures.',
      ],
      glossary: [
        {
          term: 'Nucleophile',
          definition: 'An electron-pair donor attracted to positively polarized or electron-deficient carbon centers.',
        },
      ],
      sections: [
        {
          heading: 'Substitution Overview',
          content:
            'Comparing polar protic vs. polar aprotic solvents helps predict whether a reaction follows SN1 or SN2 kinetics.',
        },
      ],
    },
    contentPages: [
      {
        page: 1,
        chapter: 'Chapter 7 · Substitution',
        title: 'SN1 vs. SN2 Mechanisms',
        paragraphs: [
          'Nucleophilic substitution replaces a leaving group on a saturated carbon atom with an incoming nucleophile. The SN2 pathway is bimolecular and concerted: bond formation and bond breaking occur simultaneously via backside attack.',
          'In contrast, SN1 is unimolecular and proceeds in two steps: slow loss of the leaving group generates a planar carbocation intermediate, followed by rapid nucleophilic capture from either face.',
        ],
        highlightNote: 'Polar aprotic solvents (DMSO, acetone) accelerate SN2 reactions.',
      },
      {
        page: 2,
        chapter: 'Chapter 8 · Elimination',
        title: 'E1 & E2 Competing Pathways',
        paragraphs: [
          'Strong bulky bases like potassium tert-butoxide favor E2 elimination to yield alkenes, especially when steric hindrance blocks backside substitution.',
          'Zaitsev’s rule predicts that non-bulky bases usually produce the more substituted, thermodynamically stable alkene.',
        ],
        highlightNote: 'Heat favors elimination over substitution.',
      },
    ],
  },
];

export const INITIAL_QUIZZES = [
  {
    id: 'quiz-nn-1',
    docId: 'doc-neural-networks',
    title: 'Neural Networks Fundamentals',
    subject: 'Machine Learning',
    difficulty: 'Medium',
    bestScore: 88,
    lastAttempted: new Date(Date.now() - 4 * 3600 * 1000).toISOString(),
    questions: [
      {
        id: 'q1',
        prompt: 'What happens if you remove all nonlinear activation functions from a deep neural network?',
        options: [
          'It trains exponentially faster with higher accuracy',
          'It collapses mathematically into a single linear transformation',
          'It automatically prevents overfitting on small datasets',
          'It eliminates the need for bias parameters',
        ],
        correctIndex: 1,
        explanation:
          'A composition of linear transformations is still linear, so stacking layers without nonlinearity adds no expressive power beyond one layer.',
      },
      {
        id: 'q2',
        prompt: 'Which calculus rule powers backpropagation across stacked layers?',
        options: ['Product rule', 'L’Hôpital’s rule', 'Chain rule', 'Mean value theorem'],
        correctIndex: 2,
        explanation:
          'Backpropagation applies the chain rule recursively from the loss back to each layer to compute partial derivatives efficiently.',
      },
      {
        id: 'q3',
        prompt: 'Why is ReLU generally preferred over Sigmoid in hidden layers of deep networks?',
        options: [
          'It outputs calibrated class probabilities',
          'It mitigates vanishing gradients for positive inputs and is cheap to compute',
          'It guarantees zero training error in one epoch',
          'It eliminates the need for a loss function',
        ],
        correctIndex: 1,
        explanation:
          'ReLU has a constant derivative of 1 for positive inputs, preventing gradients from decaying toward zero across many layers.',
      },
      {
        id: 'q4',
        prompt: 'Which symptom most clearly indicates overfitting during training?',
        options: [
          'Both training and validation loss rise steadily',
          'Training loss drops while validation loss begins rising',
          'Validation accuracy stays slightly above training accuracy',
          'Gradients remain perfectly constant across epochs',
        ],
        correctIndex: 1,
        explanation:
          'When a model memorizes training data, its training error continues falling even as performance on unseen validation data worsens.',
      },
      {
        id: 'q5',
        prompt: 'What does the dropout regularization technique do during each training step?',
        options: [
          'Deletes the lowest-accuracy class from the dataset',
          'Randomly zeroes a fraction of neuron activations to discourage co-adaptation',
          'Doubles the learning rate whenever validation loss stalls',
          'Converts all floating-point weights to binary values',
        ],
        correctIndex: 1,
        explanation:
          'Dropout prevents neurons from relying too heavily on specific peers, acting like training an ensemble of sub-networks.',
      },
    ],
  },
  {
    id: 'quiz-psych-1',
    docId: 'doc-cognitive-psych',
    title: 'Memory & Active Recall Check',
    subject: 'Psychology',
    difficulty: 'Easy',
    bestScore: 92,
    lastAttempted: new Date(Date.now() - 22 * 3600 * 1000).toISOString(),
    questions: [
      {
        id: 'pq1',
        prompt: 'Roughly how many meaningful chunks can typical human working memory hold at once?',
        options: ['1 chunk', 'About 4 chunks', '25 chunks', 'Unlimited capacity'],
        correctIndex: 1,
        explanation:
          'Modern cognitive research revises the classic estimate to around 4±1 meaningful chunks without active rehearsal.',
      },
      {
        id: 'pq2',
        prompt: 'Why does active recall outperform passive highlighting?',
        options: [
          'Highlighting uses too much visual contrast',
          'Retrieving answers strengthens memory pathways and avoids the illusion of competence',
          'Active recall removes the need for sleep consolidation',
          'Passive reading only engages motor memory',
        ],
        correctIndex: 1,
        explanation:
          'Effortful retrieval signals durable storage value to the brain and exposes real gaps in understanding.',
      },
      {
        id: 'pq3',
        prompt: 'What is the core finding of the spacing effect?',
        options: [
          'Studying in larger fonts increases retention',
          'Distributing reviews over increasing intervals beats cramming',
          'Reviewing immediately after reading is only useful for math',
          'Switching topics every 10 seconds eliminates forgetting',
        ],
        correctIndex: 1,
        explanation:
          'Spaced practice flattens the Ebbinghaus forgetting curve so memories remain accessible much longer.',
      },
    ],
  },
  {
    id: 'quiz-econ-1',
    docId: 'doc-modern-economics',
    title: 'Monetary & Fiscal Policy Sprint',
    subject: 'Economics',
    difficulty: 'Hard',
    bestScore: 76,
    lastAttempted: new Date(Date.now() - 3 * 24 * 3600 * 1000).toISOString(),
    questions: [
      {
        id: 'eq1',
        prompt: 'Which equation correctly expresses expenditure-based GDP?',
        options: ['Y = C + S + T', 'Y = C + I + G + (X − M)', 'Y = MV / P', 'Y = I + G − C'],
        correctIndex: 1,
        explanation:
          'Expenditure GDP adds Consumption, Investment, Government spending, and Net Exports (Exports minus Imports).',
      },
      {
        id: 'eq2',
        prompt: 'What distinguishes core inflation from headline CPI inflation?',
        options: [
          'Core excludes volatile food and energy prices',
          'Core only measures housing rent',
          'Core ignores central bank policy rates',
          'Core is always higher than headline inflation',
        ],
        correctIndex: 0,
        explanation:
          'Removing food and energy helps policymakers identify persistent underlying price trends.',
      },
    ],
  },
];

export const INITIAL_FLASHCARDS = [
  {
    id: 'fc-1',
    docId: 'doc-neural-networks',
    deck: 'Neural Networks',
    front: 'What is the purpose of an activation function in a neural network?',
    back: 'It introduces nonlinearity so stacked layers can model complex, non-linear relationships instead of collapsing into a single linear map.',
    mastery: 'mastered',
    nextReview: 'In 4 days',
  },
  {
    id: 'fc-2',
    docId: 'doc-neural-networks',
    deck: 'Neural Networks',
    front: 'How does backpropagation compute weight gradients?',
    back: 'It applies the chain rule from the output loss backward through cached forward activations, calculating ∂L/∂W for every layer.',
    mastery: 'learning',
    nextReview: 'Today',
  },
  {
    id: 'fc-3',
    docId: 'doc-neural-networks',
    deck: 'Neural Networks',
    front: 'Why do deep networks suffer from vanishing gradients with Sigmoid?',
    back: 'Sigmoid’s maximum derivative is 0.25. Multiplying values ≤ 0.25 across many layers shrinks early-layer gradients exponentially toward zero.',
    mastery: 'review',
    nextReview: 'Now',
  },
  {
    id: 'fc-4',
    docId: 'doc-neural-networks',
    deck: 'Neural Networks',
    front: 'What makes Adam faster to converge than vanilla SGD?',
    back: 'Adam combines momentum (moving average of gradients) with adaptive per-parameter learning rates normalized by squared gradient history.',
    mastery: 'learning',
    nextReview: 'Tomorrow',
  },
  {
    id: 'fc-5',
    docId: 'doc-cognitive-psych',
    deck: 'Cognitive Psychology',
    front: 'Define the Testing Effect (Active Recall).',
    back: 'Actively retrieving information from memory strengthens recall pathways and produces far stronger long-term retention than passive re-reading.',
    mastery: 'mastered',
    nextReview: 'In 6 days',
  },
  {
    id: 'fc-6',
    docId: 'doc-cognitive-psych',
    deck: 'Cognitive Psychology',
    front: 'What is Dual Coding Theory?',
    back: 'Combining verbal explanations with visual diagrams creates two independent memory cues, significantly improving comprehension and recall.',
    mastery: 'review',
    nextReview: 'Now',
  },
  {
    id: 'fc-7',
    docId: 'doc-modern-economics',
    deck: 'Macroeconomics',
    front: 'What are automatic stabilizers?',
    back: 'Built-in fiscal mechanisms—like progressive taxes and unemployment benefits—that automatically cushion recessions without new legislation.',
    mastery: 'mastered',
    nextReview: 'In 5 days',
  },
  {
    id: 'fc-8',
    docId: 'doc-modern-economics',
    deck: 'Macroeconomics',
    front: 'What is stagflation?',
    back: 'An economic condition combining stagnant growth, high unemployment, and rising inflation simultaneously—creating a tough central bank trade-off.',
    mastery: 'learning',
    nextReview: 'Tomorrow',
  },
];

export const INITIAL_MIND_MAPS = {
  'doc-neural-networks': {
    root: {
      id: 'nn-root',
      label: 'Neural Networks',
      summary: 'Parameterized multi-layer models that learn hierarchical representations from data through gradient-based optimization.',
      x: 50,
      y: 50,
      children: [
        {
          id: 'nn-arch',
          label: 'Architecture',
          summary: 'Layered arrangement of input, hidden, and output neurons connected by learnable weight matrices and biases.',
          x: 20,
          y: 22,
          color: '#7C3AED',
          children: [
            {
              id: 'nn-perc',
              label: 'Perceptrons',
              summary: 'Fundamental unit computing z = wᵀx + b followed by activation σ(z).',
              x: 9,
              y: 10,
            },
            {
              id: 'nn-mlp',
              label: 'Dense Layers',
              summary: 'Parallel stacks of neurons enabling GPU-accelerated matrix multiplication.',
              x: 34,
              y: 10,
            },
          ],
        },
        {
          id: 'nn-act',
          label: 'Activations',
          summary: 'Nonlinear transformations that unlock universal approximation beyond linear regression.',
          x: 80,
          y: 22,
          color: '#9333EA',
          children: [
            {
              id: 'nn-relu',
              label: 'ReLU / GELU',
              summary: 'Avoids positive saturation and preserves healthy gradient flow in deep stacks.',
              x: 68,
              y: 10,
            },
            {
              id: 'nn-softmax',
              label: 'Softmax',
              summary: 'Maps raw logits into normalized class probabilities at the output layer.',
              x: 90,
              y: 10,
            },
          ],
        },
        {
          id: 'nn-train',
          label: 'Optimization',
          summary: 'Iterative reduction of loss L(ŷ, y) using reverse-mode differentiation.',
          x: 20,
          y: 78,
          color: '#6D28D9',
          children: [
            {
              id: 'nn-bp',
              label: 'Backpropagation',
              summary: 'Applies the chain rule backward layer by layer to compute exact gradients.',
              x: 10,
              y: 90,
            },
            {
              id: 'nn-adam',
              label: 'SGD & Adam',
              summary: 'Momentum and adaptive learning rates guide convergence over mini-batches.',
              x: 35,
              y: 90,
            },
          ],
        },
        {
          id: 'nn-reg',
          label: 'Generalization',
          summary: 'Safeguards ensuring learned patterns transfer reliably to unseen validation and test data.',
          x: 80,
          y: 78,
          color: '#5B21B6',
          children: [
            {
              id: 'nn-drop',
              label: 'Dropout',
              summary: 'Randomly zeroes activations during training to prevent neuron co-adaptation.',
              x: 67,
              y: 90,
            },
            {
              id: 'nn-wd',
              label: 'Early Stopping',
              summary: 'Halts training at the validation-loss inflection point to avoid memorization.',
              x: 90,
              y: 90,
            },
          ],
        },
      ],
    },
  },
  'doc-cognitive-psych': {
    root: {
      id: 'cp-root',
      label: 'Human Memory',
      summary: 'Interacting encoding, storage, and retrieval systems that shape how durable learning occurs.',
      x: 50,
      y: 50,
      children: [
        {
          id: 'cp-stores',
          label: 'Memory Stores',
          summary: 'Information moves from sensory registers through limited working memory into long-term schemas.',
          x: 22,
          y: 25,
          color: '#7C3AED',
          children: [
            { id: 'cp-wm', label: 'Working (4±1)', summary: 'Capacity bottleneck alleviated by meaningful chunking.', x: 12, y: 11 },
            { id: 'cp-ltm', label: 'Long-Term', summary: 'Vast explicit and procedural storage consolidated via sleep.', x: 35, y: 11 },
          ],
        },
        {
          id: 'cp-enc',
          label: 'Deep Encoding',
          summary: 'Processing meaning and visual imagery dramatically boosts retention durability.',
          x: 78,
          y: 25,
          color: '#9333EA',
          children: [
            { id: 'cp-dual', label: 'Dual Coding', summary: 'Combining words with diagrams yields dual retrieval cues.', x: 66, y: 11 },
            { id: 'cp-elab', label: 'Elaboration', summary: 'Connecting new ideas to prior knowledge strengthens retrieval.', x: 89, y: 11 },
          ],
        },
        {
          id: 'cp-ret',
          label: 'Retention Tools',
          summary: 'Evidence-based habits that flatten Ebbinghaus forgetting curves.',
          x: 50,
          y: 80,
          color: '#6D28D9',
          children: [
            { id: 'cp-ar', label: 'Active Recall', summary: 'Self-testing beats passive highlighting for exam durability.', x: 32, y: 92 },
            { id: 'cp-sr', label: 'Spaced Review', summary: 'Review right before forgetting across expanding intervals.', x: 68, y: 92 },
          ],
        },
      ],
    },
  },
  'doc-modern-economics': {
    root: {
      id: 'ec-root',
      label: 'Macro Policy',
      summary: 'Fiscal and monetary levers used to stabilize cycles, contain inflation, and sustain growth.',
      x: 50,
      y: 50,
      children: [
        {
          id: 'ec-gdp',
          label: 'Measurement',
          summary: 'Core indicators tracking aggregate output, inflation, and labor slack.',
          x: 24,
          y: 26,
          color: '#7C3AED',
          children: [
            { id: 'ec-real', label: 'Real GDP', summary: 'Y = C + I + G + NX adjusted for base-year prices.', x: 14, y: 12 },
            { id: 'ec-cpi', label: 'Core CPI', summary: 'Inflation gauge excluding volatile food and energy.', x: 36, y: 12 },
          ],
        },
        {
          id: 'ec-mon',
          label: 'Monetary Policy',
          summary: 'Central banks steer interest rates to anchor inflation expectations.',
          x: 76,
          y: 26,
          color: '#9333EA',
          children: [
            { id: 'ec-rates', label: 'Policy Rates', summary: 'Higher rates raise borrowing costs and cool demand.', x: 65, y: 12 },
            { id: 'ec-lags', label: 'Time Lags', summary: 'Effects ripple through spending over 4–6 quarters.', x: 88, y: 12 },
          ],
        },
        {
          id: 'ec-fisc',
          label: 'Fiscal Policy',
          summary: 'Government spending and taxes dampen recessions directly.',
          x: 50,
          y: 80,
          color: '#6D28D9',
          children: [
            { id: 'ec-mult', label: 'Multipliers', summary: 'Autonomous demand shifts amplify across income rounds.', x: 34, y: 92 },
            { id: 'ec-stab', label: 'Stabilizers', summary: 'Progressive taxes and benefits react automatically.', x: 66, y: 92 },
          ],
        },
      ],
    },
  },
};

export const INITIAL_TASKS = [
  {
    id: 'task-1',
    title: 'Review Backpropagation derivation (Ch. 3)',
    subject: 'Machine Learning',
    docId: 'doc-neural-networks',
    day: 'Mon',
    time: '09:00 AM',
    duration: '45 min',
    priority: 'high',
    completed: true,
  },
  {
    id: 'task-2',
    title: 'Complete Neural Networks Practice Quiz',
    subject: 'Machine Learning',
    docId: 'doc-neural-networks',
    day: 'Tue',
    time: '02:00 PM',
    duration: '25 min',
    priority: 'high',
    completed: false,
  },
  {
    id: 'task-3',
    title: 'Spaced review: 20 Memory flashcards',
    subject: 'Psychology',
    docId: 'doc-cognitive-psych',
    day: 'Wed',
    time: '11:30 AM',
    duration: '20 min',
    priority: 'medium',
    completed: false,
  },
  {
    id: 'task-4',
    title: 'Summarize Monetary Policy lags',
    subject: 'Economics',
    docId: 'doc-modern-economics',
    day: 'Thu',
    time: '04:00 PM',
    duration: '35 min',
    priority: 'low',
    completed: true,
  },
  {
    id: 'task-5',
    title: 'Read SN1 vs. SN2 mechanisms',
    subject: 'Chemistry',
    docId: 'doc-organic-chem',
    day: 'Fri',
    time: '10:00 AM',
    duration: '50 min',
    priority: 'medium',
    completed: false,
  },
  {
    id: 'task-6',
    title: 'Mind map recap before weekly mock exam',
    subject: 'Machine Learning',
    docId: 'doc-neural-networks',
    day: 'Sat',
    time: '03:00 PM',
    duration: '40 min',
    priority: 'high',
    completed: false,
  },
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'Flashcard review due',
    description: '6 cards from Neural Networks & Memory are ready for spaced recall.',
    time: '12m ago',
    read: false,
    to: '/flashcards',
  },
  {
    id: 'notif-2',
    title: 'Quiz streak milestone!',
    description: 'You reached a 12-day study streak. Keep it going today.',
    time: '2h ago',
    read: false,
    to: '/analytics',
  },
  {
    id: 'notif-3',
    title: 'Summary generated',
    description: 'Introduction to Neural Networks.pdf summary and glossary are ready.',
    time: 'Yesterday',
    read: true,
    to: '/summaries',
  },
];

export const WEEKLY_ACTIVITY_DATA = [
  { day: 'Mon', minutes: 78, quizzes: 2, pages: 18 },
  { day: 'Tue', minutes: 105, quizzes: 3, pages: 24 },
  { day: 'Wed', minutes: 64, quizzes: 1, pages: 14 },
  { day: 'Thu', minutes: 122, quizzes: 3, pages: 29 },
  { day: 'Fri', minutes: 95, quizzes: 2, pages: 21 },
  { day: 'Sat', minutes: 140, quizzes: 4, pages: 34 },
  { day: 'Sun', minutes: 86, quizzes: 2, pages: 19 },
];

export const SUBJECT_MASTERY_DATA = [
  { subject: 'Machine Learning', mastery: 86, hours: 14.2, color: '#7C3AED' },
  { subject: 'Economics', mastery: 91, hours: 10.5, color: '#9333EA' },
  { subject: 'Psychology', mastery: 79, hours: 8.8, color: '#A78BFA' },
  { subject: 'Chemistry', mastery: 62, hours: 6.1, color: '#C4B5FD' },
];

export const SCORE_TREND_DATA = [
  { week: 'W1', score: 71, recall: 68 },
  { week: 'W2', score: 75, recall: 73 },
  { week: 'W3', score: 78, recall: 79 },
  { week: 'W4', score: 83, recall: 84 },
  { week: 'W5', score: 86, recall: 88 },
  { week: 'W6', score: 90, recall: 91 },
];

export const TIME_ALLOCATION_DATA = [
  { name: 'PDF Reading', value: 38, color: '#7C3AED' },
  { name: 'Quizzes', value: 26, color: '#9333EA' },
  { name: 'Flashcards', value: 22, color: '#A78BFA' },
  { name: 'Mind Maps', value: 14, color: '#DDD6FE' },
];
