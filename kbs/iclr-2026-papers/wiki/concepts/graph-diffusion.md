---
sources: [summaries/0012 - PoinnCARE - Hyperbolic Multi-Modal Learning for Enzyme Classification.md]
brief: Graph Diffusion propagates information over a graph to densify sparse representations.
---

# Graph Diffusion

## Definition
Graph diffusion is a representation-learning technique that spreads information across a graph structure so that each node can absorb signals from its neighbors and broader connectivity patterns. It is commonly used to reduce sparsity, smooth noisy features, and strengthen relational representations.

## Core Idea
Instead of relying only on a node’s original features, graph diffusion propagates information through the graph topology. This can:

- amplify weak but relevant signals,
- incorporate multi-hop neighborhood context,
- and produce more informative embeddings for downstream prediction.

In practice, graph diffusion is useful when the raw data are sparse or incomplete, but the graph structure still contains useful relational clues. See also [[concepts/representation-alignment]] and [[concepts/multi-modal-learning]].

## In the Context of PoinnCARE
In [[summaries/0012 - PoinnCARE - Hyperbolic Multi-Modal Learning for Enzyme Classification]], graph diffusion is used as part of the framework that jointly models enzyme sequence, structure, and active-site information. The paper describes graph diffusion as a way to mitigate data sparsity and enrich functional representations before alignment in hyperbolic space.

This is important because enzyme classification benefits from combining:

- sparse biological signals,
- relational structure among enzymes,
- and hierarchical label organization.

Graph diffusion helps PoinnCARE make the most of the available graph-based biological context.

## Why It Matters
Graph diffusion is especially valuable in domains where:

- observations are incomplete or unevenly distributed,
- local neighborhood information is predictive,
- and graph structure reflects meaningful relationships.

In biological learning tasks, this can improve robustness and reveal latent functional similarity between entities.

## Related Concepts
- [[concepts/hyperbolic-embedding]]
- [[concepts/hierarchical-classification]]
- [[concepts/enzyme-representation-learning]]
- [[concepts/multi-modal-learning]]
- [[concepts/representation-alignment]]

## Related Summary
- [[summaries/0012 - PoinnCARE - Hyperbolic Multi-Modal Learning for Enzyme Classification]]
