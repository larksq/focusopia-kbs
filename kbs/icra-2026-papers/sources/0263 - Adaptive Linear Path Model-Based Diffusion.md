---
doc_type: source
venue: ICRA 2026
paper_index: 263
---

# 0263. Adaptive Linear Path Model-Based Diffusion

## Provenance

- arXiv: http://arxiv.org/abs/2602.02831v1
- PDF: https://arxiv.org/pdf/2602.02831v1
- Authors: Yutaka Shimizu, Masayoshi Tomizuka
- Local PDF: not downloaded

## Linked summary

- [[summaries/0263 - Adaptive Linear Path Model-Based Diffusion]]

## Concepts

- [[concepts/been-growing|Been Growing]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/has-been|Has Been]]
- [[concepts/has-been-growing|Has Been Growing]]

## Abstract

The interest in combining model-based control approaches with diffusion models has been growing.
Although we have seen many impressive robotic control results in difficult tasks, the performance of
diffusion models is highly sensitive to the choice of scheduling parameters, making parameter tuning
one of the most critical challenges. We introduce Linear Path Model-Based Diffusion (LP-MBD), which
replaces the variance-preserving schedule with a flow-matching-inspired linear probability path.
This yields a geometrically interpretable and decoupled parameterization that reduces tuning
complexity and provides a stable foundation for adaptation. Building on this, we propose Adaptive
LP-MBD (ALP-MBD), which leverages reinforcement learning to adjust diffusion steps and noise levels
according to task complexity and environmental conditions. Across numerical studies, Brax
benchmarks, and mobile-robot trajectory tracking, LP-MBD simplifies scheduling while maintaining
strong performance, and ALP-MBD further improves robustness, adaptability, and real-time efficiency.

