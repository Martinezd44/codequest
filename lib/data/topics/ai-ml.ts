import type { Topic } from '../../types';
import { aiMlExtraLessons } from './ai-ml-expanded';

export const aiMlTopic: Topic = {
  id: 'ai-ml',
  title: 'AI & Machine Learning',
  description: 'Machine learning fundamentals, neural networks, LLMs, and prompt engineering — the most in-demand skills of the decade.',
  icon: '🤖',
  color: 'bg-violet-500/10',
  textColor: 'text-violet-400',
  borderColor: 'border-violet-500/30',
  difficulty: 'Intermediate',
  tags: ['Machine Learning', 'Neural Networks', 'LLMs', 'Prompt Engineering', 'AI Agents', 'Transformers', 'RAG', 'Model Evaluation', 'Responsible AI'],
  lessons: [
    {
      id: 'ml-fundamentals',
      title: 'Machine Learning Fundamentals',
      duration: '50 min',
      sections: [
        {
          type: 'text',
          content: 'Machine learning is programming by example, not by explicit rules. Instead of writing "if temperature > 38°C then fever = true", you show the model thousands of examples and it learns the pattern. ML has three main paradigms: Supervised learning (labeled examples), Unsupervised learning (find patterns without labels), and Reinforcement learning (learn by reward and punishment).',
        },
        {
          type: 'code',
          language: 'python',
          title: 'Supervised Learning — Classification & Regression',
          content: `import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report

# ── CLASSIFICATION: Is this email spam? ─────────────
# Feature engineering: extract numerical features from emails
# Features: [word_count, has_urgent, has_free, num_links, num_caps]
X = np.array([
    [50,  0, 0, 1, 5],   # normal
    [200, 1, 1, 10, 50], # spam
    [80,  0, 0, 2, 8],   # normal
    [300, 1, 1, 20, 80], # spam
])
y = np.array([0, 1, 0, 1])  # 0=normal, 1=spam

# Split: 80% train, 20% test (NEVER test on training data!)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Scale features (important for gradient-based models)
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)  # fit AND transform
X_test_scaled  = scaler.transform(X_test)        # ONLY transform (don't refit!)

# Train model
model = LogisticRegression()
model.fit(X_train_scaled, y_train)

# Evaluate
predictions = model.predict(X_test_scaled)
print(f"Accuracy: {accuracy_score(y_test, predictions):.2%}")
print(classification_report(y_test, predictions, target_names=['normal', 'spam']))

# Random Forest — ensemble of decision trees, often better
rf = RandomForestClassifier(n_estimators=100, random_state=42)
rf.fit(X_train, y_train)  # doesn't need scaling

# Feature importance
for feat, imp in zip(['word_count','urgent','free','links','caps'],
                      rf.feature_importances_):
    print(f"  {feat}: {imp:.3f}")`,
        },
        {
          type: 'code',
          language: 'python',
          title: 'Key ML Concepts — Bias-Variance, Overfitting, Cross-Validation',
          content: `from sklearn.model_selection import cross_val_score, GridSearchCV
from sklearn.tree import DecisionTreeClassifier
import matplotlib.pyplot as plt

# ── OVERFITTING vs UNDERFITTING ─────────────────────
# Underfitting (high bias): model too simple, can't capture patterns
# Overfitting (high variance): model memorizes training data, fails on new data

# Decision tree depth controls complexity
for max_depth in [1, 3, 5, 10, None]:
    model = DecisionTreeClassifier(max_depth=max_depth, random_state=42)
    model.fit(X_train, y_train)
    train_score = model.score(X_train, y_train)
    test_score  = model.score(X_test,  y_test)
    print(f"depth={max_depth}: train={train_score:.2%}, test={test_score:.2%}")
# depth=None: train=100%, test=60% → OVERFIT (memorized training data)
# depth=1:    train=70%,  test=68% → UNDERFIT (too simple)
# depth=3:    train=85%,  test=82% → GOOD BALANCE

# ── CROSS-VALIDATION ─────────────────────────────────
# Don't just use one train/test split — use k-fold CV
# Splits data into k folds, trains k times, averages results
model = DecisionTreeClassifier(max_depth=3)
cv_scores = cross_val_score(model, X, y, cv=5, scoring='accuracy')
print(f"CV scores: {cv_scores}")
print(f"Mean: {cv_scores.mean():.2%} ± {cv_scores.std():.2%}")

# ── HYPERPARAMETER TUNING ────────────────────────────
param_grid = {
    'max_depth': [2, 3, 5, 7],
    'min_samples_split': [2, 5, 10],
    'min_samples_leaf': [1, 2, 4],
}
grid_search = GridSearchCV(
    DecisionTreeClassifier(),
    param_grid,
    cv=5,
    scoring='accuracy',
    n_jobs=-1  # use all CPU cores
)
grid_search.fit(X_train, y_train)
print(f"Best params: {grid_search.best_params_}")
print(f"Best CV score: {grid_search.best_score_:.2%}")`,
        },
        {
          type: 'code',
          language: 'text',
          title: 'ML Problem Types & Algorithm Cheatsheet',
          content: `SUPERVISED LEARNING (labeled data):
  Classification — predict category
    Binary:      Logistic Regression, SVM, Decision Tree
    Multi-class: Random Forest, XGBoost, Neural Networks
    Text:        Naive Bayes, BERT
    Images:      CNNs (ResNet, EfficientNet)

  Regression — predict number
    Linear Regression, Ridge, Lasso
    Gradient Boosting (XGBoost, LightGBM)
    Neural Networks

UNSUPERVISED LEARNING (no labels):
  Clustering — group similar data
    K-Means, DBSCAN, Hierarchical
  Dimensionality Reduction
    PCA (Principal Component Analysis)
    t-SNE (visualization)
    UMAP

  Anomaly Detection
    Isolation Forest, Autoencoders

REINFORCEMENT LEARNING:
  Learn by reward/punishment
  Applications: game playing (AlphaGo), robotics, trading

EVALUATION METRICS:
  Classification:
    Accuracy = correct / total (bad for imbalanced classes!)
    Precision = TP / (TP + FP)  — "of predictions, how many correct?"
    Recall = TP / (TP + FN)     — "of positives, how many caught?"
    F1 = 2 × (P × R) / (P + R)  — harmonic mean
    AUC-ROC = area under ROC curve (1.0 = perfect)

  Regression:
    MAE = mean absolute error
    RMSE = root mean squared error
    R² = explained variance (1.0 = perfect)`,
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'Never test on training data — use train/test split or cross-validation.',
            'Always scale features for models that use gradients (linear, neural nets). Tree-based models don\'t need scaling.',
            'Overfitting: train accuracy >> test accuracy. Fix: regularization, more data, simpler model, dropout.',
            'Cross-validation gives more reliable performance estimate than a single split.',
            'Choose metric for your problem: accuracy (balanced data), F1 (imbalanced), RMSE (regression).',
          ],
        },
      ],
      exercises: [
        {
          id: 'ml-normalize',
          title: 'Feature Normalization',
          description: 'Implement Min-Max normalization and Z-score standardization. Min-Max scales values to [0,1]. Z-score standardizes to mean=0, std=1.',
          type: 'coding',
          starterCode: `function minMaxNormalize(values) {
  // Scale all values to range [0, 1]
  // formula: (x - min) / (max - min)

}

function zScoreStandardize(values) {
  // Standardize to mean=0, std=1
  // formula: (x - mean) / std

}`,
          testCases: [
            { input: [[0, 5, 10, 15, 20]], expected: [0, 0.25, 0.5, 0.75, 1] },
            { input: [[2, 4, 4, 4, 5, 5, 7, 9]], expected: [0, 0.2857142857142857, 0.2857142857142857, 0.2857142857142857, 0.4285714285714285, 0.4285714285714285, 0.7142857142857142, 1] },
          ],
          hints: [
            'Find min and max first, then apply formula to each value',
            'For z-score: mean = sum/n, variance = sum((x-mean)^2)/n, std = sqrt(variance)',
            'Handle edge case: if max === min, return array of zeros',
          ],
        },
      ],
      quiz: [
        {
          question: 'A model achieves 99% accuracy on training data but only 60% on test data. This is called:',
          options: ['Underfitting', 'Overfitting', 'Regularization', 'Cross-validation'],
          correct: 1,
          explanation: 'Overfitting occurs when a model memorizes training data including noise, performing great on training but poorly on unseen data. The large gap between train (99%) and test (60%) accuracy is the classic signal.',
        },
        {
          type: 'fill_blank',
          question: 'When scaling features, you should fit the scaler on [BLANK] data only, then [BLANK] both train and test sets.',
          blanks: ['training', 'transform'],
          explanation: 'If you fit the scaler on ALL data (including test), you\'re "leaking" information about the test set into training — a form of data leakage. Fit on training only, then transform both sets with those same statistics.',
        },
      ],
    },
    {
      id: 'ml-neural-networks',
      title: 'Neural Networks & Deep Learning',
      duration: '55 min',
      sections: [
        {
          type: 'text',
          content: 'A neural network is a function approximator inspired by biological neurons. It consists of layers of interconnected nodes (neurons). Each connection has a weight. Training adjusts weights via backpropagation — the chain rule of calculus applied backward through the network — to minimize a loss function.',
        },
        {
          type: 'code',
          language: 'python',
          title: 'Neural Network from Scratch (NumPy)',
          content: `import numpy as np

# ── BUILDING BLOCKS ──────────────────────────────────

# Activation functions
def relu(x):     return np.maximum(0, x)
def relu_grad(x): return (x > 0).astype(float)

def sigmoid(x):      return 1 / (1 + np.exp(-x))
def sigmoid_grad(x): s = sigmoid(x); return s * (1 - s)

def softmax(x):
    e = np.exp(x - x.max(axis=1, keepdims=True))  # numerical stability
    return e / e.sum(axis=1, keepdims=True)

# Loss functions
def cross_entropy_loss(y_pred, y_true):
    return -np.mean(np.sum(y_true * np.log(y_pred + 1e-8), axis=1))

# ── TWO-LAYER NETWORK ─────────────────────────────────
class SimpleNetwork:
    def __init__(self, input_size, hidden_size, output_size, lr=0.01):
        # Xavier initialization — prevents vanishing/exploding gradients
        self.W1 = np.random.randn(input_size, hidden_size) * np.sqrt(2/input_size)
        self.b1 = np.zeros((1, hidden_size))
        self.W2 = np.random.randn(hidden_size, output_size) * np.sqrt(2/hidden_size)
        self.b2 = np.zeros((1, output_size))
        self.lr = lr

    def forward(self, X):
        self.X = X
        # Layer 1: linear + ReLU
        self.z1 = X @ self.W1 + self.b1       # matrix multiply
        self.a1 = relu(self.z1)               # activation
        # Layer 2: linear + Softmax
        self.z2 = self.a1 @ self.W2 + self.b2
        self.a2 = softmax(self.z2)            # probabilities
        return self.a2

    def backward(self, y_true):
        n = len(y_true)
        # Output layer gradient
        dz2 = (self.a2 - y_true) / n              # softmax + cross-entropy grad
        dW2 = self.a1.T @ dz2
        db2 = dz2.sum(axis=0, keepdims=True)
        # Hidden layer gradient (backprop through ReLU)
        da1 = dz2 @ self.W2.T
        dz1 = da1 * relu_grad(self.z1)
        dW1 = self.X.T @ dz1
        db1 = dz1.sum(axis=0, keepdims=True)
        # Update weights (gradient descent)
        self.W2 -= self.lr * dW2;  self.b2 -= self.lr * db2
        self.W1 -= self.lr * dW1;  self.b1 -= self.lr * db1

    def train(self, X, y, epochs=100):
        for epoch in range(epochs):
            pred = self.forward(X)
            loss = cross_entropy_loss(pred, y)
            self.backward(y)
            if epoch % 10 == 0:
                print(f"Epoch {epoch}: loss={loss:.4f}")`,
        },
        {
          type: 'code',
          language: 'python',
          title: 'PyTorch — Industry-Standard Deep Learning',
          content: `import torch
import torch.nn as nn
import torch.optim as optim
from torch.utils.data import DataLoader, TensorDataset

# ── DEFINE A MODEL ────────────────────────────────────
class Classifier(nn.Module):
    def __init__(self, input_dim, hidden_dim, output_dim, dropout=0.3):
        super().__init__()
        self.network = nn.Sequential(
            nn.Linear(input_dim, hidden_dim),
            nn.BatchNorm1d(hidden_dim),  # normalize activations
            nn.ReLU(),
            nn.Dropout(dropout),          # randomly zero neurons — prevents overfitting
            nn.Linear(hidden_dim, hidden_dim // 2),
            nn.ReLU(),
            nn.Dropout(dropout),
            nn.Linear(hidden_dim // 2, output_dim),
        )

    def forward(self, x):
        return self.network(x)

# ── TRAINING LOOP ────────────────────────────────────
def train_model(X_train, y_train, X_val, y_val, epochs=50):
    # Convert to tensors
    dataset = TensorDataset(torch.FloatTensor(X_train), torch.LongTensor(y_train))
    loader  = DataLoader(dataset, batch_size=32, shuffle=True)

    model = Classifier(X_train.shape[1], 128, num_classes)
    optimizer = optim.Adam(model.parameters(), lr=1e-3, weight_decay=1e-4)
    criterion = nn.CrossEntropyLoss()
    scheduler = optim.lr_scheduler.ReduceLROnPlateau(optimizer, patience=5)

    best_val_loss = float('inf')
    for epoch in range(epochs):
        model.train()
        for X_batch, y_batch in loader:
            optimizer.zero_grad()           # reset gradients
            output = model(X_batch)
            loss = criterion(output, y_batch)
            loss.backward()                 # backpropagation
            torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)  # gradient clipping
            optimizer.step()                # update weights

        # Validation
        model.eval()
        with torch.no_grad():
            val_out  = model(torch.FloatTensor(X_val))
            val_loss = criterion(val_out, torch.LongTensor(y_val)).item()
            val_acc  = (val_out.argmax(1) == torch.LongTensor(y_val)).float().mean()

        scheduler.step(val_loss)
        print(f"Epoch {epoch}: val_loss={val_loss:.4f}, val_acc={val_acc:.2%}")

        # Save best model
        if val_loss < best_val_loss:
            best_val_loss = val_loss
            torch.save(model.state_dict(), 'best_model.pth')`,
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'Neural network = layers of weighted connections + activation functions. Learns by adjusting weights.',
            'Backpropagation: chain rule applied backward through the network to compute gradients.',
            'Activation functions: ReLU (hidden layers), Softmax (classification output), Sigmoid (binary output).',
            'Regularization: Dropout (randomly zero neurons), BatchNorm, weight decay — all prevent overfitting.',
            'PyTorch workflow: define model → forward pass → compute loss → backward() → optimizer.step().',
          ],
        },
      ],
      exercises: [
        {
          id: 'ml-perceptron',
          title: 'Implement a Single Perceptron',
          description: 'Implement a single perceptron that learns to classify points using the perceptron learning rule. Given training data points and labels (-1 or 1), run the update rule and return final weights.',
          type: 'coding',
          starterCode: `function trainPerceptron(points, labels, epochs = 100, lr = 0.1) {
  // points: [[x1,x2], ...], labels: [1 or -1, ...]
  // Perceptron update: if misclassified, w = w + lr * y * x
  // Return final weights [w0_bias, w1, w2]

  let weights = [0, 0, 0]; // [bias, w1, w2]

  function predict(point) {
    const sum = weights[0] + weights[1] * point[0] + weights[2] * point[1];
    return sum >= 0 ? 1 : -1;
  }

  for (let e = 0; e < epochs; e++) {
    for (let i = 0; i < points.length; i++) {
      const pred = predict(points[i]);
      if (pred !== labels[i]) {
        // Update rule: w = w + lr * y * x (with bias=1)
        weights[0] += lr * labels[i] * 1;
        weights[1] += lr * labels[i] * points[i][0];
        weights[2] += lr * labels[i] * points[i][1];
      }
    }
  }

  return weights.map(w => Math.round(w * 100) / 100);
}`,
          testCases: [
            {
              input: [[[0,0],[0,1],[1,0],[1,1]], [-1,-1,-1,1], 100, 0.1],
              expected: [0, 0.1, 0.1],
              label: 'AND gate learning',
            },
          ],
          hints: [
            'The perceptron update only fires when prediction is wrong',
            'Update rule: for each misclassified point, nudge weights toward correct answer',
            'Bias term acts like an extra input always equal to 1',
          ],
        },
      ],
      quiz: [
        {
          question: 'What is the purpose of the activation function in a neural network?',
          options: [
            'To normalize input data before training',
            'To introduce non-linearity, allowing the network to learn complex patterns',
            'To speed up gradient computation',
            'To initialize the weights randomly',
          ],
          correct: 1,
          explanation: 'Without activation functions, stacking linear layers is equivalent to a single linear transformation — it can only learn linear patterns. Non-linear activations (ReLU, sigmoid, tanh) allow networks to approximate any function, making them powerful.',
        },
        {
          type: 'fill_blank',
          question: '[BLANK] randomly zeroes out neurons during training to prevent overfitting. [BLANK] normalizes layer outputs to stabilize training.',
          blanks: ['Dropout', 'BatchNorm'],
          explanation: 'Dropout (e.g., 30% rate) forces the network to not rely on any single neuron. This acts as ensemble learning. BatchNormalization normalizes activations within each mini-batch, which stabilizes and accelerates training.',
        },
      ],
    },
    {
      id: 'ml-llms-prompting',
      title: 'LLMs & Prompt Engineering',
      duration: '45 min',
      sections: [
        {
          type: 'text',
          content: 'Large Language Models (LLMs) like GPT-4, Claude, and Gemini are transformer-based models trained on massive text corpora to predict the next token. They\'ve become general-purpose tools for coding, writing, analysis, and reasoning. Understanding how to effectively interact with them — prompt engineering — is a core skill.',
        },
        {
          type: 'code',
          language: 'python',
          title: 'Using the Claude/OpenAI API',
          content: `import anthropic
import os

client = anthropic.Anthropic(api_key=os.environ["ANTHROPIC_API_KEY"])

# ── BASIC COMPLETION ─────────────────────────────────
message = client.messages.create(
    model="claude-opus-4-6",
    max_tokens=1024,
    messages=[
        {"role": "user", "content": "Explain Big O notation in simple terms."}
    ]
)
print(message.content[0].text)

# ── SYSTEM PROMPT + CONVERSATION ─────────────────────
def chat_with_tutor(user_message: str, history: list) -> tuple[str, list]:
    system_prompt = """You are CodeQuest, an expert programming tutor.
    - Be concise and clear
    - Always include code examples
    - Ask a follow-up question to check understanding
    - Adapt to the student's level"""

    history.append({"role": "user", "content": user_message})

    response = client.messages.create(
        model="claude-opus-4-6",
        max_tokens=2048,
        system=system_prompt,
        messages=history
    )

    assistant_message = response.content[0].text
    history.append({"role": "assistant", "content": assistant_message})
    return assistant_message, history

# Multi-turn conversation
history = []
reply, history = chat_with_tutor("What is recursion?", history)
print(reply)
reply, history = chat_with_tutor("Can you show me an example with trees?", history)
print(reply)`,
        },
        {
          type: 'code',
          language: 'text',
          title: 'Prompt Engineering Techniques',
          content: `TECHNIQUE 1: Zero-Shot (just ask)
Prompt: "Classify this email as spam or not spam: 'Win a free iPhone!'"
Use for: simple tasks the model already knows

TECHNIQUE 2: Few-Shot (give examples)
Prompt:
  Email: "Win $1000 now!" → spam
  Email: "Meeting at 3pm" → not spam
  Email: "Get rich quick!"  → ???
Use for: tasks where you want a specific format or style

TECHNIQUE 3: Chain of Thought (think step by step)
Prompt: "Solve this step by step: If a train travels 120 miles in 2 hours..."
Use for: math, reasoning, complex logic. Dramatically improves accuracy.

TECHNIQUE 4: Role Assignment
Prompt: "You are a senior software engineer reviewing code for security issues.
         Review this code: ..."
Use for: getting expert-level responses in a domain

TECHNIQUE 5: Structured Output
Prompt: "Extract the company name and date from this text. Respond ONLY with
         valid JSON: {company: string, date: string}"
Use for: integrating LLM output into code

TECHNIQUE 6: Self-Consistency
Run the same prompt multiple times, take majority vote.
Use for: critical decisions where errors are costly

COMMON MISTAKES:
  ✗ Vague prompts: "Write code" → what language? what problem?
  ✗ No format spec: leads to inconsistent output
  ✗ Too long context: model may ignore early content
  ✗ Assuming factual accuracy: LLMs hallucinate
  ✓ Be specific, structured, and verify outputs`,
        },
        {
          type: 'code',
          language: 'python',
          title: 'Building an AI Agent with Tools',
          content: `import anthropic
import json

client = anthropic.Anthropic()

# ── DEFINE TOOLS ─────────────────────────────────────
tools = [
    {
        "name": "get_weather",
        "description": "Get current weather for a city",
        "input_schema": {
            "type": "object",
            "properties": {
                "city": {"type": "string", "description": "City name"},
                "unit": {"type": "string", "enum": ["celsius", "fahrenheit"]}
            },
            "required": ["city"]
        }
    },
    {
        "name": "search_code",
        "description": "Search codebase for a pattern",
        "input_schema": {
            "type": "object",
            "properties": {
                "pattern": {"type": "string"},
                "file_type": {"type": "string"}
            },
            "required": ["pattern"]
        }
    }
]

# ── TOOL IMPLEMENTATIONS ────────────────────────────
def get_weather(city: str, unit: str = "celsius") -> dict:
    # In real code: call weather API
    return {"city": city, "temp": 22, "unit": unit, "condition": "sunny"}

def search_code(pattern: str, file_type: str = "py") -> dict:
    # In real code: grep codebase
    return {"matches": [f"found '{pattern}' in 3 files"]}

tool_map = {"get_weather": get_weather, "search_code": search_code}

# ── AGENTIC LOOP ─────────────────────────────────────
def run_agent(user_message: str) -> str:
    messages = [{"role": "user", "content": user_message}]

    while True:
        response = client.messages.create(
            model="claude-opus-4-6",
            max_tokens=1024,
            tools=tools,
            messages=messages,
        )

        if response.stop_reason == "end_turn":
            # Model is done — extract final text
            for block in response.content:
                if hasattr(block, 'text'):
                    return block.text

        if response.stop_reason == "tool_use":
            # Process tool calls
            tool_results = []
            for block in response.content:
                if block.type == "tool_use":
                    fn = tool_map.get(block.name)
                    result = fn(**block.input) if fn else {"error": "unknown tool"}
                    tool_results.append({
                        "type": "tool_result",
                        "tool_use_id": block.id,
                        "content": json.dumps(result),
                    })

            # Add model response + tool results to history, continue loop
            messages.append({"role": "assistant", "content": response.content})
            messages.append({"role": "user", "content": tool_results})

result = run_agent("What's the weather in Miami and search for 'import' in Python files?")
print(result)`,
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'LLMs predict the next token — they don\'t "understand". But this simple objective, scaled up, creates surprisingly powerful reasoning.',
            'Temperature: 0 = deterministic/factual, 1 = creative/varied. Use 0 for code/structured output.',
            'Chain-of-thought prompting dramatically improves reasoning accuracy. "Think step by step."',
            'Agents = LLM + tools. The model decides which tools to call and interprets results in a loop.',
            'Never trust LLM output for critical facts without verification — hallucination is a fundamental limitation.',
          ],
        },
      ],
      exercises: [
        {
          id: 'ml-tokenizer',
          title: 'Simple Tokenizer',
          description: 'Implement a basic word-level tokenizer that converts text to token IDs and back. Build a vocabulary from the training corpus and handle unknown tokens.',
          type: 'coding',
          starterCode: `function buildTokenizer(corpus) {
  // corpus: array of strings
  // Build vocab from all words, assign IDs
  // Return object with encode(text) and decode(ids) methods

  const vocab = new Map();
  const reverseVocab = new Map();
  vocab.set('<UNK>', 0);  // unknown token
  reverseVocab.set(0, '<UNK>');
  let nextId = 1;

  for (const text of corpus) {
    for (const word of text.toLowerCase().split(/\\s+/)) {
      if (!vocab.has(word)) {
        vocab.set(word, nextId);
        reverseVocab.set(nextId, word);
        nextId++;
      }
    }
  }

  return {
    encode: function(text) {
      return text.toLowerCase().split(/\\s+/).map(w => vocab.get(w) ?? 0);
    },
    decode: function(ids) {
      return ids.map(id => reverseVocab.get(id) ?? '<UNK>').join(' ');
    },
    vocabSize: nextId,
  };
}`,
          testCases: [
            {
              input: [['hello world', 'hello there'], 'hello world'],
              expected: [1, 2],
              label: 'encode known words',
            },
            {
              input: [['hello world'], 'unknown word'],
              expected: [0, 2],
              label: 'unknown maps to 0',
            },
          ],
          hints: [
            'Build the vocabulary by iterating over all words in the corpus',
            'Each unique word gets a unique integer ID starting from 1',
            '<UNK> token (ID 0) handles words not seen during training',
          ],
        },
      ],
      quiz: [
        {
          question: 'Which prompting technique works best for improving LLM performance on math and multi-step reasoning tasks?',
          options: ['Zero-shot prompting', 'Few-shot prompting', 'Chain-of-thought prompting', 'Role assignment'],
          correct: 2,
          explanation: 'Chain-of-thought (CoT) prompting — asking the model to "think step by step" — dramatically improves accuracy on reasoning tasks. It forces the model to generate intermediate reasoning steps rather than jumping to an answer, reducing errors.',
        },
        {
          type: 'fill_blank',
          question: 'In the LLM agent loop, when the model returns stop_reason="[BLANK]", you execute the requested function and return results. When stop_reason="[BLANK]", the agent is done.',
          blanks: ['tool_use', 'end_turn'],
          explanation: 'The agentic loop: model generates a response. If it wants to call a tool (tool_use), your code executes it and sends results back. This continues until the model has enough information and stops with end_turn.',
        },
      ],
    },
    ...aiMlExtraLessons,
  ],
};
