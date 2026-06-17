---
doc_type: short
full_text: sources/3096 - RADAR - VQ-VAE Decoder of VAR is a Good Student for Restoring Against Degradation by Acceleration.md
---

# 3096. RADAR: VQ-VAE Decoder of VAR is a Good Student for Restoring Against Degradation by Acceleration

**Source type:** CVPR 2026 accepted paper
**Paper title:** RADAR: VQ-VAE Decoder of VAR is a Good Student for Restoring Against Degradation by Acceleration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_RADAR_VQ-VAE_Decoder_of_VAR_is_a_Good_Student_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_RADAR_VQ-VAE_Decoder_of_VAR_is_a_Good_Student_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual Autoregressive Modeling (VAR) has recently emerged as a powerful paradigm for image
generation that surpasses diffusion models in efficiency and quality. However, accelerating
attention computation in VAR is still challenging because attention patterns across scales exhibit
strong and complex semantic biases that early coarse-scale tokens dominate global structure, while
fine-scale tokens mainly refine local details. Existing acceleration methods rely on heuristic token
pruning or fixed attention masks, lacking a principled way to balance acceleration and semantic
fidelity. In this work, we propose a two-stage acceleration framework for VAR. First, we introduce a
semantic-cost-aware masking strategy (SCA-Mask) that quantifies the importance of each attention
tile and formulates mask shape design as a cost-constrained optimization problem. This enables
adaptive pruning under a given compute budget while preserving essential semantic context. Second,
we present Post-Acceleration Adaptation (PAA), a decoder-side fine-tuning scheme that employs
internal knowledge distillation to restore image quality from pruned latents. PAA does not require
external data and uses a lightweight LoRA-based adaptation, providing a highly efficient alternative
to retraining the autoregressive transformer. Comprehensive experiments across multiple VAR tasks
demonstrate that our method achieves decent speedup with negligible loss of visual fidelity,
yielding a principled and effective pathway toward fast and high-quality visual autoregressive
generation.

## Key concepts

- [[concepts/autoregressive-generation|Autoregressive Generation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/visual-token-pruning|Visual Token Pruning]]

## Source note

- [[sources/3096 - RADAR - VQ-VAE Decoder of VAR is a Good Student for Restoring Against Degradation by Acceleration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Ziyang, Zhang, Yue, Wang, Mingdao, Zhang, Yasen, Song, Teer, Tian, Yu, Li, Xueming

