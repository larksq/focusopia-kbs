---
sources: [summaries/0012 - PoinnCARE - Hyperbolic Multi-Modal Learning for Enzyme Classification.md, summaries/0008 - CORDS - Continuous Representations of Discrete Structures.md]
brief: Representations that can be encoded and decoded without losing information.
---

# Invertible Representations

An **invertible representation** is a transformation between two forms of data that preserves enough information to recover the original input exactly or in a well-defined way. In practice, this means the model can work in a transformed space for convenience, while still decoding back to the source structure without ambiguity.

In the context of [[summaries/0008 - CORDS - Continuous Representations of Discrete Structures]], invertibility is the key property that makes continuous field-based set representation viable. CORDS maps a discrete set of spatial objects into continuous fields and can decode those fields back into the original discrete set, including object locations, attributes, and implicit count information.

## Why invertibility matters

Invertibility is useful when a problem is easier to solve in one representation than another, but the original form still needs to be recovered later. It helps avoid information loss, which is especially important for structured outputs such as sets, graphs, sequences, or geometric objects.

Common benefits include:

- **Exact recoverability** of the original structure
- **Stable intermediate representations** for learning and inference
- **Cleaner handling of variable-size outputs**
- **Reduced reliance on lossy padding or compression schemes**

## In CORDS

CORDS uses invertibility to move between:

- a **discrete set** of objects
- a **continuous density field** encoding object presence and count
- a **continuous feature field** encoding object attributes

This design allows the model to operate entirely in continuous space while still producing discrete outputs at the end. The invertible mapping is especially important because the number of objects is not known beforehand, and the representation must preserve cardinality information as well as object-level details.

## Key characteristics

- **Bidirectional mapping** between source and target representations
- **Information preservation** rather than approximation alone
- **Compatibility with continuous models** such as neural fields and diffusion-style methods
- **Support for variable-cardinality prediction** through encoded count information

## Related concepts

- [[concepts/continuous-set-representations]]
- [[concepts/neural-fields]]
- [[concepts/variable-cardinality-prediction]]
- [[concepts/object-detection]]
- [[concepts/simulation-based-inference]]

## Summary connection

CORDS shows how invertible representations can bridge discrete and continuous modeling: the continuous space makes learning easier, while invertibility ensures that no essential structure is lost in translation.

See also: [[summaries/0012 - PoinnCARE - Hyperbolic Multi-Modal Learning for Enzyme Classification]]