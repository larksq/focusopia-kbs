---
doc_type: short
full_text: sources/3117 - Region-Adaptive Sampling for Diffusion Transformers.md
---

# 3117. Region-Adaptive Sampling for Diffusion Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** Region-Adaptive Sampling for Diffusion Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Region-Adaptive_Sampling_for_Diffusion_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Region-Adaptive_Sampling_for_Diffusion_Transformers_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion models (DMs) have become the state-of-the-art for generative tasks across domains, but
their reliance on sequential forward passes limits real-time performance. Prior acceleration methods
mainly reduce sampling steps or reuse intermediate results. Leveraging the flexibility of Diffusion
Transformers (DiTs) to handle variable token counts, we propose RAS, a training-free sampling
strategy that dynamically assigns different update ratios to image regions based on model focus. Our
key observation is that at each step, DiTs concentrate on semantically meaningful areas, and these
regions exhibit strong continuity across consecutive steps. Exploiting this, RAS updates only
focused regions while reusing cached noise for others, with focus determined from the previous
step's output. Evaluated on Stable Diffusion 3 and Lumina-Next-T2I, RAS achieves up to 2.36x and
2.51x speedups, respectively, with minimal quality loss. This demonstrates a practical step toward
more efficient diffusion transformers for real-time generation.

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3117 - Region-Adaptive Sampling for Diffusion Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Ziming, Yang, Yifan, Zhang, Chengruidong, Zhang, Yiqi, Qiu, Lili, You, Yang, Yang, Yuqing

