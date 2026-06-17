---
sources: [summaries/phi-former-interactions-573b9ce5.md]
brief: Learning interactions across multiple levels of representation.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2239
focusopia_cluster_tags:
  - focusopia/cluster/society-5-0-2239
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/society-5-0-1613
  - focusopia/cluster/society-5-0-1973
  - focusopia/cluster/society-5-0-2213
  - focusopia/cluster/society-5-0-2239
---

# Hierarchical Interaction Learning

Hierarchical interaction learning is a modeling approach that captures relationships across multiple representation levels rather than treating all interactions as occurring at a single scale. It is useful when the same system can be understood in both fine-grained and coarse-grained terms, such as atoms, motifs, and larger structural units.

## Core idea

Instead of learning only direct element-to-element relations, hierarchical interaction learning models interactions at several levels and lets those levels inform one another. This often improves both **predictive performance** and **interpretability**, because the model can connect low-level signals to higher-level structure.

## In the source document

In [[summaries/phi-former-interactions-573b9ce5]], the Phi-Former paper applies hierarchical interaction learning to [[concepts/compound-protein-interactions|compound-protein interactions]] (CPIs). The method represents compounds and proteins hierarchically and learns interactions across:

- **atom-atom** pairs
- **motif-motif** pairs
- **atom-motif** pairs

This design reflects the idea that biological recognition is not purely atomic; functional groups and motifs often act as meaningful units of binding and activity.

## Why hierarchy matters

Hierarchical modeling helps when a domain contains nested structure:

- **Atomic level** captures local chemical detail
- **Motif level** captures recurring functional substructures
- **Cross-level interactions** capture how different granularities align during binding or recognition

By combining these views, the model can better approximate real-world mechanisms than a single-resolution representation.

## Typical components

Hierarchical interaction learning systems often include:

- **multi-scale representations** of the entities involved
- **pairwise interaction modules** at each scale
- **intra-level learning** to strengthen same-level relationships
- **inter-level learning** to connect different levels of abstraction
- **pre-training or auxiliary objectives** to align the hierarchy

## Benefits

### Better biological or structural alignment
The hierarchy can mirror the natural organization of the domain, making the model more faithful to the underlying process.

### Improved generalization
Learning across levels can reduce overfitting to one specific granularity and allow transfer of signal between scales.

### More interpretable outputs
The model can highlight which atoms, motifs, or cross-level combinations are responsible for a prediction, supporting [[concepts/interpretable-machine-learning|interpretable machine learning]].

## Related concepts

- [[concepts/compound-protein-interactions|Compound-protein interactions]]
- [[concepts/interpretable-machine-learning|Interpretable machine learning]]
- [[concepts/drug-discovery-ai|AI for drug discovery]]
- [[summaries/phi-former-interactions-573b9ce5]]

## Practical takeaway

Hierarchical interaction learning is a useful pattern whenever the objects being modeled have meaningful structure at more than one scale. Phi-Former shows how this can be used to improve CPI prediction by combining atomic detail with motif-level biology.

See also: [[summaries/systematic-investing-trading-and-market-analysis__0141__the-price-of-freedom-exploring-expressivity-and-runtime-tradeoffs-in-equivariant]]