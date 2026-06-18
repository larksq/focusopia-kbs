---
sources: [summaries/0012 - PoinnCARE - Hyperbolic Multi-Modal Learning for Enzyme Classification.md]
brief: Geometry that represents hierarchies efficiently in low dimensions.
---

# Hyperbolic Embedding

## Overview
Hyperbolic embedding is a representation learning approach that places data in **hyperbolic space** rather than ordinary Euclidean space. It is especially effective for **hierarchical**, **tree-like**, or **taxonomy-structured** data because hyperbolic geometry can represent expanding branching structures more compactly.

In the context of [[summaries/0012 - PoinnCARE - Hyperbolic Multi-Modal Learning for Enzyme Classification]], hyperbolic embedding is used to model the **EC number hierarchy** for enzyme classification while combining multiple biological modalities.

## Why Hyperbolic Space Helps
Many real-world label systems are hierarchical:

- parent-child relationships
- nested classes and subclasses
- branching taxonomies

Euclidean space often requires higher dimensionality to preserve these relationships well. Hyperbolic space, by contrast, naturally expands, making it more suitable for representing hierarchies with fewer dimensions.

## Key Properties
### 1. Hierarchy Preservation
Hyperbolic embeddings can place general concepts near the center and more specific concepts farther out, reflecting hierarchical depth.

### 2. Low-Dimensional Efficiency
Because of exponential volume growth in hyperbolic geometry, hierarchical structures can often be embedded more compactly than in Euclidean space.

### 3. Better Fit for Tree-Like Data
Any domain with ontology-like or taxonomy-like structure can benefit, including:

- biological function hierarchies
- knowledge graphs
- taxonomies
- recommendation hierarchies

## In PoinnCARE
PoinnCARE uses hyperbolic embedding to represent enzyme labels in the **EC system**, which is inherently hierarchical. The paper combines this geometry with multi-modal enzyme information:

- sequence features
- structure features
- active-site features

The goal is to align rich biological evidence while keeping the label space faithful to the EC hierarchy.

## Related Ideas
- [[concepts/hierarchical-classification]]
- [[concepts/multi-modal-learning]]
- [[concepts/representation-alignment]]
- [[concepts/graph-diffusion]]
- [[concepts/enzyme-representation-learning]]

## When to Use
Hyperbolic embedding is a strong design choice when:

- the target labels form a hierarchy
- preserving parent-child structure matters
- compact representation is important
- Euclidean embeddings struggle to capture nested relations

## Summary
Hyperbolic embedding is a geometry-aware representation method that is especially well suited to hierarchical data. In PoinnCARE, it supports enzyme EC classification by encoding the EC taxonomy in a space that naturally reflects hierarchical structure and works well with multi-modal biological signals.