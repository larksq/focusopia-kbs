---
doc_type: short
full_text: sources/1110 - The Better You Learn, the Smarter You Prune - Towards Efficient Vision-Language-Action Models Via Differentiable Token Pruning.md
---

# 1110. The Better You Learn, the Smarter You Prune: Towards Efficient Vision-Language-Action Models Via Differentiable Token Pruning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** The Better You Learn, the Smarter You Prune: Towards Efficient Vision-Language-Action Models Via Differentiable Token Pruning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.12594v2
- PDF: https://arxiv.org/pdf/2509.12594v2

## Abstract-backed summary

We present LightVLA, a simple yet effective differentiable token pruning framework for
vision-language-action (VLA) models. While VLA models have shown impressive capability in executing
real-world robotic tasks, their deployment on resource-constrained platforms is often bottlenecked
by the heavy attention-based computation over large sets of visual tokens. LightVLA addresses this
challenge through adaptive, performance-driven pruning of visual tokens: It generates dynamic
queries to evaluate visual token importance, and adopts Gumbel softmax to enable differentiable
token selection. Through fine-tuning, LightVLA learns to preserve the most informative visual tokens
while pruning tokens which do not contribute to task execution, thereby improving efficiency and
performance simultaneously. Notably, LightVLA requires no heuristic magic numbers and introduces no
additional trainable parameters, making it compatible with modern inference frameworks. Experimental
results demonstrate that LightVLA outperforms different VLA models and existing token pruning
methods across diverse tasks on the LIBERO benchmark, achieving higher success rates with
substantially reduced computational overhead. Specifically, LightVLA reduces FLOPs and latency by
59.1% and 38.2% respectively, with a 2.6% improvement in task success rate. Meanwhile, we also
investigate the learnable query-based token pruning method LightVLA* with additional trainable
parameters, which also achieves satisfactory performance. Our work reveals that as VLA pursues
optimal performance, LightVLA spontaneously learns to prune tokens from a performance-driven
perspective. To the best of our knowledge, LightVLA is the first work to apply adaptive visual token
pruning to VLA tasks with the collateral goals of efficiency and performance, marking a significant
step toward more efficient, powerful and practical real-time robotic systems.

## Key concepts

- [[concepts/action-vla|Action VLA]]
- [[concepts/fine-tuning|Fine Tuning]]
- [[concepts/language-action|Language Action]]
- [[concepts/language-action-vla|Language Action VLA]]

## Source note

- [[sources/1110 - The Better You Learn, the Smarter You Prune - Towards Efficient Vision-Language-Action Models Via Differentiable Token Pruning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Titong Jiang, Xuefeng Jiang, Yuan Ma, Xin Wen, Bailin Li, Kun Zhan, Peng Jia, Yahui Liu, Sheng Sun, Xianpeng Lang

