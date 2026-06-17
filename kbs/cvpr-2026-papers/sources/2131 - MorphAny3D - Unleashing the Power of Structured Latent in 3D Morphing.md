---
doc_type: source
venue: CVPR 2026
paper_index: 2131
---

# 2131. MorphAny3D: Unleashing the Power of Structured Latent in 3D Morphing

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_MorphAny3D_Unleashing_the_Power_of_Structured_Latent_in_3D_Morphing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_MorphAny3D_Unleashing_the_Power_of_Structured_Latent_in_3D_Morphing_CVPR_2026_paper.pdf
- Authors: Sun, Xiaokun, Cai, Zeyu, Tang, Hao, Tai, Ying, Yang, Jian, Zhang, Zhenyu
- Local PDF: not downloaded

## Linked summary

- [[summaries/2131 - MorphAny3D - Unleashing the Power of Structured Latent in 3D Morphing]]

## Concepts

- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/instruction-based-video-editing|Instruction-Based Video Editing]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Abstract

3D morphing remains challenging due to the difficulty of generating semantically consistent and
temporally smooth deformations, especially across categories. We present MorphAny3D, a training-free
framework that leverages Structured Latent (SLAT) representations for high-quality 3D morphing. Our
key insight is that intelligently blending source and target SLAT features within the attention
mechanisms of 3D generators naturally produces plausible morphing sequences. To this end, we
introduce Morphing Cross-Attention (MCA), which fuses source and target information for structural
coherence, and Temporal-Fused Self-Attention (TFSA), which enhances temporal consistency by
incorporating features from preceding frames. An orientation correction strategy further mitigates
the pose ambiguity within the morphing steps. Extensive experiments show that our method generates
state-of-the-art morphing sequences, even for challenging cross-category cases. MorphAny3D further
supports advanced applications such as decoupled morphing and 3D style transfer, and can be
generalized to other SLAT-based generative models. Project page:
https://xiaokunsun.github.io/MorphAny3D.github.io/.

