---
doc_type: short
full_text: sources/0012 - PoinnCARE - Hyperbolic Multi-Modal Learning for Enzyme Classification.md
---

# PoinnCARE: Hyperbolic Multi-Modal Learning for Enzyme Classification

## Overview
PoinnCARE is an ICLR 2026 Poster paper that proposes a **hyperbolic multi-modal learning framework** for **enzyme commission (EC) number prediction**. The central idea is to jointly model **enzyme sequences, structures, and active sites** while preserving the **hierarchical nature of EC labels** in a low-dimensional hyperbolic space.

## Problem Addressed
EC number prediction is important for understanding enzyme function and enabling biotechnology applications, but existing methods face two major limitations:

1. They often fail to represent the **hierarchical relationships** among enzyme classes.
2. They may underuse crucial **structural** and **active-site** information.

PoinnCARE targets both issues by combining multi-modal signals with geometry that is well suited to hierarchies.

## Core Idea
The method learns enzyme representations from multiple modalities and aligns them in **hyperbolic space**, which is naturally expressive for tree-like and hierarchical structures. This design helps the model:

- capture EC taxonomy relationships more faithfully,
- integrate complementary biological evidence,
- and support compact representations with theoretical advantages in low dimensions.

## Main Components
### Multi-Modal Enzyme Encoding
PoinnCARE jointly encodes three sources of information:

- **Sequence features**
- **Structural features**
- **Active-site features**

This multi-view setup is intended to provide a richer functional description than sequence-only approaches. See also [[concepts/multi-modal-learning]] and [[concepts/enzyme-representation-learning]].

### Hyperbolic Representation Learning
The model places enzyme embeddings in hyperbolic space to better reflect the **hierarchical EC system**. This choice is especially useful when labels are organized in nested categories. See [[concepts/hyperbolic-embedding]] and [[concepts/hierarchical-classification]].

### Graph Diffusion and Alignment
PoinnCARE incorporates **graph diffusion** and **alignment techniques** to reduce sparsity and strengthen the learned functional representations. The alignment step helps connect modalities so that sequence, structure, and active-site views reinforce each other. See [[concepts/graph-diffusion]] and [[concepts/representation-alignment]].

## Findings
According to the paper summary, experiments on four CARE benchmark datasets show that PoinnCARE:

- consistently outperforms state-of-the-art baselines,
- improves EC number prediction performance,
- and benefits from modeling both hierarchy and multi-modal biological context.

## Why It Matters
This work is notable because it combines several themes that often appear separately in biological ML:

- **hierarchical label modeling**,
- **hyperbolic geometry**,
- **multi-modal integration**,
- and **enzyme function prediction**.

It suggests that for structured biological ontologies, geometry-aware multi-modal learning can outperform flat Euclidean approaches.

## Keywords
EC number prediction, enzyme function, hyperbolic space learning, multi-modal learning, enzyme structure, enzyme active site

## Source Links
- OpenReview: https://openreview.net/forum?id=dGxAYNK6JU
- PDF: https://openreview.net/pdf/5df24f20434fd1e5bc5cc6f616e7328566fabead.pdf

## Notes
This summary is based on the paper abstract and source metadata provided with the document. The title and source links are preserved for traceability.

## Related Concepts
- [[concepts/label-correlation]]
- [[concepts/loss-design]]
- [[concepts/dataset-benchmarking]]
- [[concepts/continuous-set-representations]]
- [[concepts/invertible-representations]]
