---
doc_type: short
full_text: sources/0513 - Uni-DAD - Unified Distillation and Adaptation of Diffusion Models for Few-step Few-shot Image Generation.md
---

# 0513. Uni-DAD: Unified Distillation and Adaptation of Diffusion Models for Few-step Few-shot Image Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Uni-DAD: Unified Distillation and Adaptation of Diffusion Models for Few-step Few-shot Image Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bahram_Uni-DAD_Unified_Distillation_and_Adaptation_of_Diffusion_Models_for_Few-step_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bahram_Uni-DAD_Unified_Distillation_and_Adaptation_of_Diffusion_Models_for_Few-step_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion models (DMs) produce high-quality images, yet their sampling remains costly when adapted
to new domains. Distilled DMs are faster but typically remain confined within their teacher's
domain. Thus, fast and high-quality generation for novel domains relies on two-stage pipelines:
Adapt-then-Distill or Distill-then-Adapt. However, both add design complexity and often degrade
quality or diversity. We introduce Uni-DAD, a single-stage pipeline that unifies DM distillation and
adaptation. It couples two training signals: (i) a dual-domain distribution-matching distillation
(DMD) objective that guides the student toward the distributions of the source teacher and a target
teacher, and (ii) a multi-head generative adversarial network (GAN) loss that encourages target
realism across multiple feature scales. The source domain distillation preserves diverse source
knowledge, while the multi-head GAN stabilizes training and reduces overfitting, especially in
few-shot regimes. The inclusion of a target teacher facilitates adaptation to more structurally
distant domains. We evaluate Uni-DAD on two comprehensive benchmarks for few-shot image generation
(FSIG) and subject-driven personalization (SDP) using diffusion backbones. It delivers better or
comparable quality to state-of-the-art (SoTA) adaptation methods even with less than 4 sampling
steps, and often surpasses two-stage pipelines in quality and diversity. Code:
https://github.com/yaramohamadi/uni-DAD .

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]

## Source note

- [[sources/0513 - Uni-DAD - Unified Distillation and Adaptation of Diffusion Models for Few-step Few-shot Image Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bahram, Yara, Desbos, Mélodie, Shateri, Mohammadhadi, Granger, Eric

