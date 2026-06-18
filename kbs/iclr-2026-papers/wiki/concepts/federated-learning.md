---
sources: [summaries/0018 - Unlocking the Potential of Weighting Methods in Federated Learning Through Communication Compression.md]
brief: Training models across many clients without centralizing their data.
---

# Federated Learning

Federated learning is a distributed machine learning setup where multiple clients, devices, or institutions train a shared model while keeping their data local. Instead of sending raw data to a central server, participants typically exchange model updates, gradients, or other compact signals. This makes federated learning especially useful when data is private, sensitive, or naturally siloed across organizations.

## Core idea

The central challenge in federated learning is to learn from heterogeneous local datasets without directly pooling them. This creates a tension between:

- **Statistical efficiency**: making good use of non-identical client data
- **Communication efficiency**: limiting expensive rounds of client-server communication
- **Privacy and governance**: avoiding raw data centralization

Because clients may differ strongly in data distribution, sample size, or availability, federated learning often needs specialized optimization methods to remain stable and effective.

## Common characteristics

- **Decentralized data ownership**: each client keeps its own data locally
- **Iterative coordination**: training proceeds through repeated communication rounds
- **Heterogeneity**: client data are often non-IID and imbalanced
- **Communication bottlenecks**: network cost can dominate runtime
- **Optimization complexity**: algorithms must handle partial participation, noisy updates, and drift across clients

## Optimization perspective

Federated learning is closely tied to [[concepts/optimization]], especially in settings with heterogeneous data. Many methods are designed to improve convergence under distribution shift or client imbalance. One family of approaches is **weighting methods**, which adjust the influence of different clients or local objectives to better reflect the distributed problem structure.

The source document [[summaries/0018 - Unlocking the Potential of Weighting Methods in Federated Learning Through Communication Compression]] highlights an important limitation of this broader area: while weighting methods can be strong in terms of iteration complexity, they do not by themselves solve the communication bottleneck. That paper proposes combining weighting methods with [[concepts/communication_compression]] to reduce communication overhead while preserving useful convergence guarantees.

## Why federated learning matters

Federated learning is valuable when organizations or devices need to collaborate without exposing raw data. Typical motivations include:

- privacy-sensitive applications
- cross-silo collaboration
- mobile and edge-device learning
- regulatory and governance constraints
- bandwidth-limited environments

## Related concepts

- [[concepts/communication_compression]]
- [[concepts/weighting_methods]]
- [[concepts/convex_optimization]]
- [[concepts/stochastic_optimization]]
- [[concepts/optimization]]
- [[summaries/0018 - Unlocking the Potential of Weighting Methods in Federated Learning Through Communication Compression]]