---
doc_type: short
full_text: sources/0078 - AffordGrasp - Cross-Modal Diffusion for Affordance-Aware Grasp Synthesis.md
---

# 0078. AffordGrasp: Cross-Modal Diffusion for Affordance-Aware Grasp Synthesis

**Source type:** CVPR 2026 accepted paper
**Paper title:** AffordGrasp: Cross-Modal Diffusion for Affordance-Aware Grasp Synthesis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_AffordGrasp_Cross-Modal_Diffusion_for_Affordance-Aware_Grasp_Synthesis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_AffordGrasp_Cross-Modal_Diffusion_for_Affordance-Aware_Grasp_Synthesis_CVPR_2026_paper.pdf

## Abstract-backed summary

Generating human grasping poses that accurately reflect both object geometry and user-specified
interaction semantics is essential for natural hand-object interactions in AR/VR and embodied AI.
However, existing semantic grasping approaches struggle with the large modality gap between 3D
object representations and textual instructions, and often lack explicit spatial or semantic
constraints, leading to physically invalid or semantically inconsistent grasps. In this work, we
present AffordGrasp, a diffusion-based framework that produces physically stable and semantically
faithful human grasps with high precision. We first introduce a scalable annotation pipeline that
automatically enriches hand-object interaction datasets with fine-grained structured language labels
capturing interaction intent. Building upon these annotations, AffordGrasp integrates an
affordance-aware latent representation of hand poses with a dual-conditioning diffusion process,
enabling the model to jointly reason over object geometry, spatial affordances, and instruction
semantics. A distribution adjustment module further enforces physical contact consistency and
semantic alignment. We evaluate AffordGrasp across four instruction-augmented benchmarks derived
from HO-3D, OakInk, GRAB, and AffordPose, and observe substantial improvements over state-of-the-art
methods in grasp quality, semantic accuracy, and diversity.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/embodied-ai|Embodied AI]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0078 - AffordGrasp - Cross-Modal Diffusion for Affordance-Aware Grasp Synthesis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Xiaofei, Zhang, Yi, Liu, Yumeng, Ma, Yuexin, Shi, Yujiao, He, Xuming

