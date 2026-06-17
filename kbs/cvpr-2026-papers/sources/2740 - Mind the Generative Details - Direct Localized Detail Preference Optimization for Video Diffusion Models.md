---
doc_type: source
venue: CVPR 2026
paper_index: 2740
---

# 2740. Mind the Generative Details: Direct Localized Detail Preference Optimization for Video Diffusion Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_Mind_the_Generative_Details_Direct_Localized_Detail_Preference_Optimization_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_Mind_the_Generative_Details_Direct_Localized_Detail_Preference_Optimization_for_CVPR_2026_paper.pdf
- Authors: Huang, Zitong, Zhang, Kaidong, Ding, Yukang, Gao, Chao, Ding, Rui, Chen, Ying, Zuo, Wangmeng
- Local PDF: not downloaded

## Linked summary

- [[summaries/2740 - Mind the Generative Details - Direct Localized Detail Preference Optimization for Video Diffusion Models]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Abstract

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

