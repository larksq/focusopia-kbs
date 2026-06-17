---
doc_type: short
full_text: sources/3653 - Adaptive Video Distillation - Mitigating Oversaturation and Temporal Collapse in Few-Step Generation.md
---

# 3653. Adaptive Video Distillation: Mitigating Oversaturation and Temporal Collapse in Few-Step Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Adaptive Video Distillation: Mitigating Oversaturation and Temporal Collapse in Few-Step Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/You_Adaptive_Video_Distillation_Mitigating_Oversaturation_and_Temporal_Collapse_in_Few-Step_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/You_Adaptive_Video_Distillation_Mitigating_Oversaturation_and_Temporal_Collapse_in_Few-Step_CVPR_2026_paper.pdf

## Abstract-backed summary

Video generation has recently emerged as a central task in the field of generative AI. However, the
substantial computational cost inherent in video synthesis makes model distillation a critical
technique for efficient deployment. Despite its significance, there is a scarcity of methods
specifically designed for video diffusion models. Prevailing approaches often directly adapt image
distillation techniques, which frequently lead to artifacts such as oversaturation, temporal
inconsistency, and mode collapse. To address these challenges, we propose a novel distillation
framework tailored specifically for video diffusion models. Its core innovations include: (1) an
adaptive regression loss that dynamically adjusts spatial supervision weights to prevent artifacts
arising from excessive distribution shifts; (2) a temporal regularization loss to counteract
temporal collapse, promoting smooth and physically plausible sampling trajectories; and (3) an
inference-time frame interpolation strategy that reduces sampling overhead while preserving
perceptual quality. Extensive experiments and ablation studies on the VBench and VBench2 benchmarks
demonstrate that our method achieves stable few-step video synthesis, significantly enhancing
perceptual fidelity and motion realism. It consistently outperforms existing distillation baselines
across multiple metrics.

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3653 - Adaptive Video Distillation - Mitigating Oversaturation and Temporal Collapse in Few-Step Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: You, Yuyang, Li, Yongzhi, Li, Jiahui, Mu, Yadong, Chen, Quan, Jiang, Peng

