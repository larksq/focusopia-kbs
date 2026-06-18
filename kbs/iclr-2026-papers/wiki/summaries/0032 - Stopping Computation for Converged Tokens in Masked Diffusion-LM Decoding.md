---
doc_type: short
full_text: sources/0032 - Stopping Computation for Converged Tokens in Masked Diffusion-LM Decoding.md
---

# Stopping Computation for Converged Tokens in Masked Diffusion-LM Decoding

## Summary
This paper introduces **SureLock**, a compute-saving decoding method for **masked diffusion language models** that stops reprocessing token positions once they have become sufficiently stable during iterative generation. Instead of recomputing attention and feed-forward blocks for every token at every step, SureLock **locks** positions whose posterior distribution has converged, then reuses their cached keys and values so other tokens can still attend to them. The result is a substantial reduction in decoding cost while preserving generation quality.

## Source
- **Paper title:** Stopping Computation for Converged Tokens in Masked Diffusion-LM Decoding
- **OpenReview:** https://openreview.net/forum?id=PzhNnMepgl
- **PDF:** https://openreview.net/pdf/7a62ee0acb5491a26d9640ce498d7ee7927c7e45.pdf
- **Project page:** https://daioba.github.io/surelock
- **Venue:** ICLR 2026 Poster
- **Primary area:** generative models
- **Authors:** Daisuke Oba, Danushka Bollegala, Masahiro Kaneko, Naoaki Okazaki

## Core idea
Masked diffusion LMs generate text through repeated refinement, progressively unmasking tokens. The paper observes that many positions become effectively fixed before decoding finishes, yet standard samplers still spend compute on them. SureLock addresses this by detecting when a token’s posterior has stabilized, then:

1. **Locks** that token position,
2. **Skips** its query projection and feed-forward computation in later steps,
3. **Caches** its attention keys and values so unlocked tokens can continue attending to it.

This makes compute scale with the number of still-unlocked tokens rather than all tokens.

## Method details
SureLock relies on a **sure condition** that identifies when a token has converged enough to stop recomputation. Once locked, the token is treated as fixed for the remainder of sampling. The paper frames the main per-iteration cost reduction as changing the dominant cost from roughly **O(N²d)** to **O(MNd)**, where:
- **N** = sequence length
- **M** = number of unlocked token positions
- **d** = model dimension

As decoding progresses, **M decreases**, so the method becomes increasingly efficient.

## Findings
- On **LLaDA-8B**, SureLock reduces **algorithmic FLOPs by 30–50%** compared with the same sampler without locking.
- The method maintains **comparable generation quality**.
- The paper provides a **theoretical analysis** showing that monitoring the **local KL divergence** at lock time is sufficient to bound deviation in final token probabilities.

## Why it matters
SureLock is a practical example of **adaptive compute** for generative decoding: it spends less work on tokens that are already stable, without breaking the ability of other tokens to condition on them. This makes it relevant to research on [[concepts/compute-efficient-sampling]], [[concepts/adaptive-computation]], and [[concepts/attention-caching]] in large language model decoding.

## Key concepts
- [[concepts/masked-diffusion-language-models]]
- [[concepts/iterative-decoding]]
- [[concepts/compute-efficient-sampling]]
- [[concepts/adaptive-computation]]
- [[concepts/attention-caching]]
- [[concepts/local-kl-divergence]]
- [[concepts/token-convergence]]

## Takeaway
The paper shows that masked diffusion decoding can be made significantly cheaper by identifying and freezing converged tokens early, yielding a clear efficiency win with little quality loss.

## Related Concepts
- [[concepts/adaptive-compute]]
- [[concepts/discrete-diffusion]]
- [[concepts/accuracy-cost-tradeoffs]]
- [[concepts/high-probability-bounds]]
- [[concepts/non-autoregressive-learning]]
- [[concepts/transformer-theory]]
