---
doc_type: short
full_text: sources/0008 - CORDS - Continuous Representations of Discrete Structures.md
---

# CORDS - Continuous Representations of Discrete Structures

**Source type:** ICLR 2026 Poster paper  
**Paper title:** CORDS - Continuous Representations of Discrete Structures  
**OpenReview:** https://openreview.net/forum?id=RObkOKADBU  
**PDF:** https://openreview.net/pdf/b6803f5bc10c4e487ed978962b2e9527498f6111.pdf

## Summary
CORDS proposes an [[concepts/continuous-set-representations|invertible continuous representation]] for variable-sized discrete objects. Instead of predicting padded sets or separately inferring set cardinality, the method maps a discrete set into continuous fields that jointly encode object locations, count, and attributes. This lets models operate in field space while still allowing exact decoding back to discrete objects.

The paper frames set prediction as a continuous inference problem and introduces two complementary fields:

- a **density field** that represents object presence and implicitly encodes the number of objects
- a **feature field** that carries object-specific attributes on the same support

Because the transformation is invertible, the representation is not just a relaxed approximation; it is designed to preserve the information needed to recover the original set exactly. This makes CORDS broadly applicable to tasks with unknown or varying cardinality.

## Key ideas
- **Variable-cardinality prediction:** handle outputs whose size is not known in advance.
- **Invertible encoding/decoding:** move between discrete sets and continuous fields without losing recoverability.
- **Field-based modeling:** perform learning in continuous space rather than directly over padded sets.
- **Implicit count representation:** encode object multiplicity through the density field.
- **Cross-domain generality:** the same formulation applies across vision, chemistry, and scientific inference.

## What the method targets
CORDS is evaluated on tasks where set size variability is a central challenge, including:

- **Object detection**
- **Molecular generation and regression**
- **Simulation-based inference**
- A mathematical task involving **recovery of local maxima**

## Findings
The paper reports that CORDS can robustly handle unknown set sizes while maintaining competitive accuracy across domains. Its main advantage is conceptual simplicity: by representing discrete structures as continuous fields, it reduces reliance on padding, explicit size prediction, or ad hoc set-size handling.

## Why it matters
CORDS connects [[concepts/neural-fields|neural fields]] with structured prediction over sets. It offers a reusable representation for problems where the number of entities changes across examples, making it relevant for [[concepts/variable-cardinality-prediction|variable-cardinality prediction]], [[concepts/object-detection|object detection]], and [[concepts/simulation-based-inference|simulation-based inference]].

## Takeaway
The paper's core contribution is an invertible continuous encoding for discrete sets that makes variable-size prediction simpler, more general, and easier to model with standard continuous-space learning methods.

## Related Concepts
- [[concepts/continuous-set-representations]]
- [[concepts/invertible-representations]]
- [[concepts/variable-cardinality-prediction]]
- [[concepts/accuracy-cost-tradeoffs]]
- [[concepts/adaptive-compute]]
- [[concepts/loss-design]]
- [[concepts/neural-symbolic-ai]]
