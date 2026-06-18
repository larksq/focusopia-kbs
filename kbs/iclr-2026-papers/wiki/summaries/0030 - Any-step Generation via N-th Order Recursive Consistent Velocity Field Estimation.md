---
doc_type: short
full_text: sources/0030 - Any-step Generation via N-th Order Recursive Consistent Velocity Field Estimation.md
---

# Any-step Generation via N-th Order Recursive Consistent Velocity Field Estimation

**Source type:** Accepted ICLR 2026 poster paper  
**Authors:** Peng Sun, Tao Lin  
**Venue:** ICLR 2026 Poster  
**Primary area:** Generative models  
**Source links:** [OpenReview](https://openreview.net/forum?id=GnawtLKGkP) · [PDF](https://openreview.net/pdf/494c5aac1137087d98223cbca5e7250db9410478.pdf) · [Code](https://github.com/LINs-lab/RCGM)

## Overview

This paper proposes **N-th order Recursive Consistent velocity field estimation for Generative Modeling (RCGM)**, a framework for few-step and any-step generative modeling that aims to simplify training while improving stability and scalability.

The core idea is to unify several existing fast generation methods under one recursive formulation and then extend them to higher-order settings. The authors show that common one-step approaches, including consistency models and MeanFlow models, can be interpreted as special cases of **1st-order RCGM**. This provides a broader conceptual framework for understanding [[concepts/consistency-models|consistency-based generation]] and related [[concepts/velocity-fields|velocity field]] methods.

## Main contributions

- Introduces **RCGM**, a recursive formulation for generation with variable step counts.
- Shows that existing one-step methods are special cases of the 1st-order form.
- Extends the method to **higher-order recursion** (
\(N \ge 2\)), which improves stability.
- Demonstrates that the method supports **stable full-parameter training** at large scale.
- Reports strong results for both image generation and unified multimodal generation.

## Key findings

### 1. Higher-order recursion improves stability
The paper argues that the jump from first-order to higher-order recursive consistent velocity estimation is not just a mathematical extension, but a practical fix for instability in small-step generators. Compared with conventional 1st-order approaches, the proposed method is more robust during training and less prone to collapse.

### 2. Strong few-step generation performance
On ImageNet 256×256, a **675M-parameter diffusion transformer** trained with RCGM reaches **1.48 FID** using only **2 sampling steps**. This places the method among strong few-step generation approaches and shows that high quality is possible without many iterative denoising steps.

### 3. Scales to very large multimodal models
A major claim is that RCGM enables stable training of a **20B unified multimodal model** with full parameters. The model achieves a **0.86 GenEval score** in only **2 steps**, suggesting the method is viable beyond small image-only setups.

## Why it matters

The paper addresses several limitations of prior few-step generation methods:

- high computational overhead,
- reliance on complex multi-loss training recipes,
- multi-stage optimization pipelines,
- poor stability at scale.

RCGM is positioned as a cleaner and more general framework that may reduce engineering complexity while improving both quality and trainability. In that sense, it is relevant to ongoing work on [[concepts/fast-sampling|fast sampling]], [[concepts/generative-model-training|generative model training]], and scalable [[concepts/multimodal-generation|multimodal generation]].

## Notable claims

- Conventional consistency and MeanFlow-style methods can be unified as special cases.
- Higher-order recursion yields better training stability than 1st-order methods.
- The method supports both small-scale image generation and large-scale multimodal training.
- The approach is presented as an end-to-end alternative to more complex multi-component training systems.

## Practical takeaways

- If you are studying few-step generation, this paper suggests that **order matters**: moving beyond first-order consistency can improve optimization behavior.
- If you are building large generative models, the paper highlights the importance of **stable parameter-efficient or full-parameter training** under short sampling budgets.
- The work may serve as a conceptual bridge between consistency-based generators, velocity-field formulations, and broader any-step generation methods.

## Related concepts

- [[concepts/consistency-models]]
- [[concepts/fast-sampling]]
- [[concepts/velocity-fields]]
- [[concepts/generative-model-training]]
- [[concepts/multimodal-generation]]

## Source

- [OpenReview discussion](https://openreview.net/forum?id=GnawtLKGkP)
- [Paper PDF](https://openreview.net/pdf/494c5aac1137087d98223cbca5e7250db9410478.pdf)
- [Implementation repository](https://github.com/LINs-lab/RCGM)

## Related Concepts
- [[concepts/adaptive-compute]]
- [[concepts/loss-design]]
- [[concepts/multi-modal-learning]]
- [[concepts/discrete-diffusion]]
- [[concepts/non-autoregressive-learning]]
- [[concepts/stochastic-optimization]]
- [[concepts/accuracy-cost-tradeoffs]]
- [[concepts/task-weighting]]
