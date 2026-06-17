---
doc_type: short
full_text: sources/2421 - EVLF - Early Vision-Language Fusion for Generative Dataset Distillation.md
---

# 2421. EVLF: Early Vision-Language Fusion for Generative Dataset Distillation

**Source type:** CVPR 2026 accepted paper
**Paper title:** EVLF: Early Vision-Language Fusion for Generative Dataset Distillation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cai_EVLF_Early_Vision-Language_Fusion_for_Generative_Dataset_Distillation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cai_EVLF_Early_Vision-Language_Fusion_for_Generative_Dataset_Distillation_CVPR_2026_paper.pdf

## Abstract-backed summary

Dataset distillation (DD) aims to synthesize compact training sets that enable models to achieve
high accuracy with significantly fewer samples. Recent diffusion-based DD methods commonly introduce
semantic guidance through late-stage cross-attention, where textual prompts tend to dominate the
generative process. Although this strategy enforces label relevance, it diminishes the contribution
of visual latents, resulting in over-corrected samples that mirror prompt patterns rather than
reflecting intrinsic visual features. To solve this problem, we introduce an Early Vision-Language
Fusion (EVLF) method that aligns textual and visual embeddings at the transition between the encoder
and the generative backbone. By incorporating a lightweight cross-attention module at this
transition, the early representations simultaneously encode local textures and global semantic
directions across the denoising process. Importantly, EVLF is plug-and-play and can be easily
integrated into any diffusion-based dataset distillation pipeline with an encoder. It works across
different denoiser architectures and sampling schedules without any task-specific modifications.
Extensive experiments demonstrate that EVLF generates semantically faithful and visually coherent
synthetic data, yielding consistent improvements in downstream classification accuracy across varied
settings. Source code is available at https://github.com/wenqi-cai297/earlyfusion-for-dd .

## Key concepts

- [[concepts/dataset-distillation|Dataset Distillation]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2421 - EVLF - Early Vision-Language Fusion for Generative Dataset Distillation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cai, Wenqi, Zou, Yawen, Li, Guang, Gu, Chunzhi, Zhang, Chao

