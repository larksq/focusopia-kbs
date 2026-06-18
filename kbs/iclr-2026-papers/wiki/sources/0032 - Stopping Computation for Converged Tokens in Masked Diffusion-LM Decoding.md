# Stopping Computation for Converged Tokens in Masked Diffusion-LM Decoding

This source note is one accepted ICLR 2026 OpenReview paper. Preserve the paper title and source links in generated notes.

## Source

- Paper title: Stopping Computation for Converged Tokens in Masked Diffusion-LM Decoding
- OpenReview: https://openreview.net/forum?id=PzhNnMepgl
- PDF URL: https://openreview.net/pdf/7a62ee0acb5491a26d9640ce498d7ee7927c7e45.pdf
- Local PDF: var/topic-research/source-libs/iclr-2026-papers/pdfs/0032__PzhNnMepgl__stopping-computation-for-converged-tokens-in-masked-diffusion-lm-decoding.pdf
- Local PDF status: existing (627278 bytes)
- Venue: ICLR 2026 Poster
- Primary area: generative models
- Authors: Daisuke Oba, Danushka Bollegala, Masahiro Kaneko, Naoaki Okazaki
- Keywords: diffusion language models, compute efficient sampling, skipping compute, adaptive attention

## TLDR
No TLDR provided.

## Abstract
Masked Diffusion Language Models generate sequences via iterative sampling that progressively unmasks tokens. However, they still recompute the attention and feed-forward blocks for every token position at every step---even when many unmasked tokens are essentially fixed, resulting in substantial waste in compute.
We propose **SureLock**: when the posterior at an unmasked position has stabilized across steps (our *sure* condition), we *lock* that position---thereafter skipping its query projection and feed-forward sublayers---while caching its attention keys and values so other positions can continue to attend to it.
This reduces the dominant per-iteration computational cost from $O(N^2d)$ to $O(MNd)$ where $N$ is the sequence length, $M$ is the number of unlocked token positions, and $d$ is the model dimension.
In practice, $M$ decreases as the iteration progresses, yielding substantial savings.
On LLaDA-8B, SureLock reduces algorithmic FLOPs by 30--50\% relative to the same sampler without locking, 
while maintaining comparable generation quality.
We also provide a theoretical analysis to justify the design rationale of SureLock:  monitoring only the local KL at the lock step suffices to bound the deviation in final token probabilities. Our project page is available at https://daioba.github.io/surelock.
