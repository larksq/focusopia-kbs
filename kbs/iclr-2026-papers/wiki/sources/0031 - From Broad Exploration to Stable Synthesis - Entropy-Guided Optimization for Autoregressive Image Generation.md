# From Broad Exploration to Stable Synthesis: Entropy-Guided Optimization for Autoregressive Image Generation

This source note is one accepted ICLR 2026 OpenReview paper. Preserve the paper title and source links in generated notes.

## Source

- Paper title: From Broad Exploration to Stable Synthesis: Entropy-Guided Optimization for Autoregressive Image Generation
- OpenReview: https://openreview.net/forum?id=NCLjpR2MDq
- PDF URL: https://openreview.net/pdf/9dafdde03fc617fb6691c8bd666b3ffed66b77a5.pdf
- Local PDF: var/topic-research/source-libs/iclr-2026-papers/pdfs/0031__NCLjpR2MDq__from-broad-exploration-to-stable-synthesis-entropy-guided-optimization-for-autoregressive.pdf
- Local PDF status: existing (12722587 bytes)
- Venue: ICLR 2026 Poster
- Primary area: foundation or frontier models, including LLMs
- Authors: Han Song, Yucheng Zhou, Jianbing Shen, Yu Cheng
- Keywords: Language Models, Autoregressive Image Generation, Chain-of-Thought

## TLDR
No TLDR provided.

## Abstract
Combining Chain-of-Thought (CoT) with Reinforcement Learning (RL) improves text-to-image (T2I) generation, yet the underlying interaction between CoT's exploration and RL's optimization remains unclear. We present a systematic entropy-based analysis that yields three key insights: (1) CoT expands the generative exploration space, while RL contracts it toward high-reward regions; (2) final reward is strongly negatively correlated with both the mean and variance of image-token entropy, highlighting the need to reduce uncertainty and instability; and (3) the entropy of the textual CoT directly governs downstream image quality, with lower-entropy CoTs leading to better generations. Motivated by these findings, we propose Entropy-Guided Group Relative Policy Optimization (EG-GRPO), a fine-tuning strategy that reallocates optimization budget by uncertainty: low-entropy tokens are excluded from reward-driven updates to preserve stability, while high-entropy tokens receive an entropy bonus that encourages structured exploration without collapse. Experiments on standard T2I benchmarks demonstrate that EG-GRPO achieves state-of-the-art performance.
