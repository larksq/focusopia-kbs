---
doc_type: short
full_text: sources/0582 - Self-Evaluation Unlocks Any-Step Text-to-Image Generation.md
---

# 0582. Self-Evaluation Unlocks Any-Step Text-to-Image Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Self-Evaluation Unlocks Any-Step Text-to-Image Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yu_Self-Evaluation_Unlocks_Any-Step_Text-to-Image_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yu_Self-Evaluation_Unlocks_Any-Step_Text-to-Image_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce the Self-Evaluating Model (Self-E), a novel, from-scratch training approach for
text-to-image generation that supports any-step inference. Self-E learns from data similarly to a
Flow Matching model, while simultaneously employing a novel self-evaluation mechanism: it evaluates
its own generated samples using its current score estimates, effectively serving as a dynamic
self-teacher. Unlike traditional diffusion or flow models, it does not rely solely on local
supervision, which typically necessitates many inference steps. Unlike distillation-based
approaches, it does not require a pretrained teacher. This combination of instantaneous local
learning and self-driven global matching bridges the gap between the two paradigms, enabling the
training of a high-quality text-to-image model from scratch that excels even at very low step
counts. Extensive experiments on large-scale text-to-image benchmarks show that Self-E not only
excels in few-step generation, but is also competitive with state-of-the-art Flow Matching models at
50 steps. We further find that its performance improves monotonically as inference steps increase,
enabling both ultra-fast few-step generation and high-quality long-trajectory sampling within a
single unified model. To our knowledge, Self-E is the first from-scratch, any-step text-to-image
model, offering a unified framework for efficient and scalable generation.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0582 - Self-Evaluation Unlocks Any-Step Text-to-Image Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yu, Xin, Qi, Xiaojuan, Li, Zhengqi, Zhang, Kai, Zhang, Richard, Lin, Zhe, Shechtman, Eli, Wang, Tianyu, Nitzan, Yotam

