---
sources: [summaries/0026 - SCRAPL - Scattering Transform with Random Paths for Machine Learning.md, summaries/0022 - Transformers as Unsupervised Learning Algorithms - A study on Gaussian Mixtures.md]
brief: Learning patterns from unlabeled data without target supervision.
---

# Unsupervised Learning

Unsupervised learning is a family of methods that infer structure from **unlabeled data**. Instead of predicting a provided target, the goal is to discover latent patterns such as clusters, mixture components, densities, manifolds, or other hidden organization in the data.

## Core idea

In unsupervised learning, the model receives inputs without explicit output labels. It must extract useful structure on its own, often by optimizing objectives related to:

- density estimation
- clustering
- latent variable inference
- representation learning
- anomaly detection

This makes unsupervised learning central to many areas of statistics and machine learning, especially when labeled data is scarce or unavailable.

## Common classical methods

Well-known unsupervised approaches include:

- **Expectation-Maximization (EM)** for latent-variable models
- **Gaussian Mixture Models (GMMs)** for probabilistic clustering and density estimation
- **Spectral methods** for decomposition and parameter recovery
- **Tensor methods** for higher-order moment-based estimation

These methods are often mathematically grounded but can be sensitive to initialization, assumptions, and distribution shift.

## Why it matters for transformers

The paper [[summaries/0022 - Transformers as Unsupervised Learning Algorithms - A study on Gaussian Mixtures]] studies whether transformers can act as **unsupervised learning algorithms**, not just sequence predictors or supervised in-context learners.

Its main setting is **Gaussian Mixture Models**, a canonical unsupervised learning problem. The paper proposes **TGMM**, a transformer-based framework that learns multiple GMM tasks using a shared backbone.

### Key takeaways from the paper

- Transformers can be used to solve **unsupervised estimation tasks**.
- TGMM empirically competes with classical methods such as **EM** and spectral algorithms.
- The model shows **robustness to distribution shift**.
- Theoretically, transformers can approximate **EM** and **cubic tensor power iterations**.
- This provides evidence that transformers can implement core unsupervised procedures, including some **high-order tensor operations**.

## Relationship to nearby concepts

Unsupervised learning connects naturally to:

- [[concepts/gaussian-mixture-models]] — a standard probabilistic unsupervised model
- [[concepts/expectation-maximization]] — a classic iterative method for latent-variable estimation
- [[concepts/spectral-methods]] — algebraic techniques used in some unsupervised recovery tasks
- [[concepts/transformer-theory]] — analysis of what transformers can compute or approximate
- [[concepts/in-context-learning]] — a related but usually supervised setting, which this paper contrasts with unsupervised learning

## Intuition

A useful way to think about unsupervised learning is: the model must **invent the labels indirectly** by finding structure in the data. In a Gaussian mixture, that means inferring which hidden component likely generated each observation and estimating the component parameters without supervision.

The paper’s contribution is important because it suggests transformers are not limited to mapping inputs to known outputs; they can also behave like **general-purpose unsupervised inference machines**.

See also: [[summaries/0026 - SCRAPL - Scattering Transform with Random Paths for Machine Learning]]