---
doc_type: source
venue: CVPR 2026
paper_index: 276
---

# 0276. Delta Rectified Flow Sampling for Text-to-Image Editing

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Beaudouin_Delta_Rectified_Flow_Sampling_for_Text-to-Image_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Beaudouin_Delta_Rectified_Flow_Sampling_for_Text-to-Image_Editing_CVPR_2026_paper.pdf
- Authors: Beaudouin, Gaspard, Li, Minghan, Kim, Jaeyeon, Yoon, Sung-Hoon, Wang, Mengyu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0276 - Delta Rectified Flow Sampling for Text-to-Image Editing]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

We propose Delta Rectified Flow Sampling (DRFS), a novel inversion-free, path-aware editing
framework within rectified flow models for text-to-image editing. DRFS is a distillation-based
method that explicitly models the discrepancy between the source and target velocity fields in order
to mitigate over-smoothing artifacts rampant in prior distillation sampling approaches. We further
introduce a time-dependent shift term to push noisy latents closer to the target trajectory,
enhancing the alignment with the target distribution. We theoretically demonstrate that disabling
this shift recovers Delta Denoising Score (DDS), bridging score-based diffusion optimization and
velocity-based rectified-flow optimization. Moreover, under rectified-flow dynamics, a linear shift
schedule recovers the inversion-free method FlowEdit as a strict special case, yielding a unifying
view of optimization and ODE editing. We conduct an analysis to guide the design of our shift term,
and experimental results on the widely used PIE Benchmark indicate that DRFS achieves superior
editing quality, fidelity, and controllability while requiring no architectural modifications. Code
is available at https://github.com/Harvard-AI-and-Robotics-Lab/DeltaRectifiedFlowSampling.

