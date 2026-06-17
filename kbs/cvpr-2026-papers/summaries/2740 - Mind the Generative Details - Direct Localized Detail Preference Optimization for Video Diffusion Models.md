---
doc_type: short
full_text: sources/2740 - Mind the Generative Details - Direct Localized Detail Preference Optimization for Video Diffusion Models.md
---

# 2740. Mind the Generative Details: Direct Localized Detail Preference Optimization for Video Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Mind the Generative Details: Direct Localized Detail Preference Optimization for Video Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_Mind_the_Generative_Details_Direct_Localized_Detail_Preference_Optimization_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_Mind_the_Generative_Details_Direct_Localized_Detail_Preference_Optimization_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Aligning text-to-video diffusion models with human preferences is crucial for generating
high-quality videos. Existing Direct Preference Otimization (DPO) methods rely on multi-sample
ranking and task-specific critic models, which is inefficient and often yields ambiguous global
supervision. To address these limitations, we propose LocalDPO, a novel post-training framework that
constructs localized preference pairs from real videos and optimizes alignment at the
spatio-temporal region level. We design an automated pipeline to efficiently collect preference pair
data that generates preference pairs with a single inference per prompt, eliminating the need for
external critic models or manual annotation. Specifically, we treat high-quality real videos as
positive samples and generate corresponding negatives by locally corrupting them with random
spatio-temporal masks and inpainting only the masked regions using the frozen base model. During
training, we introduce a region-aware DPO loss that restricts preference learning to corrupted areas
for rapid convergence. Experiments on Wan2.1 and CogVideoX demonstrate that LocalDPO consistently
improves video fidelity, temporal coherence and human preference scores over other post-training
approaches, establishing a more efficient and fine-grained paradigm for video generator alignment.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/2740 - Mind the Generative Details - Direct Localized Detail Preference Optimization for Video Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Zitong, Zhang, Kaidong, Ding, Yukang, Gao, Chao, Ding, Rui, Chen, Ying, Zuo, Wangmeng

