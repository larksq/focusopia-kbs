---
doc_type: short
full_text: sources/0036 - Conditioned Initialization for Attention.md
---

# Conditioned Initialization for Attention

## Source

- **Paper title:** Conditioned Initialization for Attention
- **OpenReview:** https://openreview.net/forum?id=cKNOCYPo2W
- **PDF:** https://openreview.net/pdf/224af19cb1db77002488bc02b630761039463494.pdf
- **Venue:** ICLR 2026 Poster
- **Authors:** Hemanth Saratchandran, Simon Lucey
- **Keywords:** spectral conditioning transformers, spectral properties of attention

## Summary

This paper argues that **attention weight initialization** is an important and underexplored factor in Transformer training dynamics. Instead of relying on standard random initialization or weight transfer methods such as mimetic initialization and teacher-based weight selection, the authors propose **conditioned initialization**: a principled way to initialize query, key, and value weights so that the attention layer has better spectral properties.

The central idea is that initialization can create an optimization bias that shapes how training proceeds. By improving the conditioning of the attention Jacobian, the method aims to make optimization more stable and efficient. The paper presents both theoretical and empirical evidence that this approach can reduce the condition number of the attention Jacobian, which is linked to better trainability.

## Key ideas

- Attention initialization is not neutral; it can influence training behavior from the start.
- Better spectral properties of the attention layer can improve optimization stability.
- Conditioned initialization is designed to improve the Jacobian conditioning of attention.
- The method is intended to be simple and broadly compatible with Transformer architectures.

## Findings

- **Theory:** Conditioned initialization can potentially reduce the condition number of the attention Jacobian.
- **Practice:** The method accelerates convergence.
- **Generalization:** It improves performance across diverse applications, suggesting that initialization quality matters beyond optimization speed.
- **Usability:** The approach is easy to apply and integrates into many Transformer variants.

## Why it matters

The paper highlights initialization as a first-class design choice for Transformers, not just a technical detail. It connects training dynamics to spectral analysis and suggests that improving the initial geometry of attention may be a general route to more stable and effective learning. This relates to broader themes in [[concepts/transformer-initialization]], [[concepts/spectral-conditioning]], and [[concepts/optimization-stability]].

## Notes

- The contribution is specifically about **attention-layer initialization**, not a new attention mechanism.
- The work emphasizes **spectral conditioning** as a useful lens for understanding Transformer training.
- It is framed as a lightweight improvement that can be adopted without major architectural changes.


## Related Concepts
- [[concepts/initialization-bias]]
- [[concepts/transformer-theory]]
- [[concepts/stochastic-optimization]]
- [[concepts/loss-design]]
- [[concepts/uncertainty-quantification]]
- [[concepts/interpretability]]
