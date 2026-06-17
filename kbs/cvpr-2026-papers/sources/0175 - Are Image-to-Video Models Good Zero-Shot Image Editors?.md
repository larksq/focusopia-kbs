---
doc_type: source
venue: CVPR 2026
paper_index: 175
---

# 0175. Are Image-to-Video Models Good Zero-Shot Image Editors?

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Are_Image-to-Video_Models_Good_Zero-Shot_Image_Editors_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Are_Image-to-Video_Models_Good_Zero-Shot_Image_Editors_CVPR_2026_paper.pdf
- Authors: Zhang, Zechuan, Chen, Zhenyuan, Yang, Zongxin, Yang, Yi
- Local PDF: not downloaded

## Linked summary

- [[summaries/0175 - Are Image-to-Video Models Good Zero-Shot Image Editors?]]

## Concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Abstract

Large-scale video diffusion models exhibit strong world-simulation and temporal reasoning
capabilities, yet their potential as zero-shot image editors remains underexplored. We present
\ifedit IF-Edit (Image Edit by Generating Frames), a tuning-free framework that repurposes
pre-trained image-to-video diffusion models for instruction-driven image editing. \ifedit IF-Edit
addresses three core obstacles--prompt misalignment, redundant temporal latents, and blurry
late-stage frames--via: (1) a Chain-of-Thought Prompt Enhancement module that reformulates static
editing instructions into temporally grounded reasoning prompts; (2) a Temporal Latent Dropout
strategy that compresses frame latents after the expert-switch point, accelerating denoising while
preserving global semantics and temporal coherence; and (3) a Self-Consistent Post-Refinement step
that refines the sharpest late-stage frame through a brief still-video trajectory, leveraging the
video prior for sharper and more faithful results. Extensive experiments across four public
benchmarks--covering non-rigid deformations, physical and temporal reasoning, and general
instruction editing--show that \ifedit IF-Edit achieves strong performance on non-rigid and
reasoning-centric tasks while remaining competitive on general-purpose edits. Our study offers a
systematic view of video diffusion models as image editors, revealing their unique strengths,
limitations, and a simple recipe for unified video-image generative reasoning.

