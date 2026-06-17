---
doc_type: short
full_text: sources/1604 - SeaCache - Spectral-Evolution-Aware Cache for Accelerating Diffusion Models.md
---

# 1604. SeaCache: Spectral-Evolution-Aware Cache for Accelerating Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** SeaCache: Spectral-Evolution-Aware Cache for Accelerating Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chung_SeaCache_Spectral-Evolution-Aware_Cache_for_Accelerating_Diffusion_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chung_SeaCache_Spectral-Evolution-Aware_Cache_for_Accelerating_Diffusion_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion models are a strong backbone for visual generation, but their inherently sequential
denoising process leads to slow inference. Previous methods accelerate sampling by caching and
reusing intermediate outputs based on feature distances between adjacent timesteps. However,
existing caching strategies typically rely on raw feature differences that entangle content and
noise. This design overlooks spectral evolution, where low-frequency structure appears early and
high-frequency detail is refined later. We introduce Spectral-Evolution-Aware Cache (SeaCache), a
training-free cache schedule that bases reuse decisions on a spectrally aligned representation.
Through theoretical and empirical analysis, we derive a Spectral-Evolution-Aware (SEA) filter that
preserves content-relevant components while suppressing noise. Employing SEA-filtered input features
to estimate redundancy leads to dynamic schedules that adapt to content while respecting the
spectral priors of the underlying diffusion model. Extensive experiments on diverse visual
generative models and the baselines show that SeaCache achieves state-of-the-art latency-quality
trade-offs.

## Key concepts

- [[concepts/diffusion-model-acceleration|Diffusion Model Acceleration]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1604 - SeaCache - Spectral-Evolution-Aware Cache for Accelerating Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chung, Jiwoo, Hyun, Sangeek, Lee, MinKyu, Han, Byeongju, Cha, Geonho, Wee, Dongyoon, Hong, Youngjun, Heo, Jae-Pil

