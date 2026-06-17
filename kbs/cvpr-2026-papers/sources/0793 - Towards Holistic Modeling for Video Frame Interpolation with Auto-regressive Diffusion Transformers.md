---
doc_type: source
venue: CVPR 2026
paper_index: 793
---

# 0793. Towards Holistic Modeling for Video Frame Interpolation with Auto-regressive Diffusion Transformers

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Peng_Towards_Holistic_Modeling_for_Video_Frame_Interpolation_with_Auto-regressive_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Peng_Towards_Holistic_Modeling_for_Video_Frame_Interpolation_with_Auto-regressive_Diffusion_CVPR_2026_paper.pdf
- Authors: Peng, Xinyu, Li, Han, Huang, Yuyang, Zheng, Ziyang, Wang, Yaoming, Chen, Xin, Dai, Wenrui, Li, Chenglin, Zou, Junni, Xiong, Hongkai
- Local PDF: not downloaded

## Linked summary

- [[summaries/0793 - Towards Holistic Modeling for Video Frame Interpolation with Auto-regressive Diffusion Transformers]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Abstract

Existing video frame interpolation (VFI) methods often adopt a frame-centric approach, processing
videos as independent short segments (e.g., triplets), which leads to temporal inconsistencies and
motion artifacts. To overcome this, we propose a holistic, video-centric paradigm named Local
Diffusion Forcing for Video Frame Interpolation (LDF-VFI). Our framework is built upon an
auto-regressive diffusion transformer that models the entire video sequence to ensure long-range
temporal coherence. To mitigate error accumulation inherent in auto-regressive generation, we
introduce a novel skip-concatenate sampling strategy that effectively maintains temporal stability.
Furthermore, LDF-VFI incorporates sparse, local attention and tiled VAE encoding, a combination that
not only enables efficient processing of long sequences but also allows generalization to arbitrary
spatial resolutions (e.g., 4K) at inference without retraining. An enhanced conditional VAE decoder,
which leverages multi-scale features from the input video, further improves reconstruction fidelity.
Empirically, LDF-VFI achieves state-of-the-art performance on challenging VFI benchmarks,
demonstrating superior per-frame quality and temporal consistency, especially in scenes with large
motion.

