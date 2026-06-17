---
doc_type: short
full_text: sources/3775 - MedKCO - Medical Vision-Language Pretraining via Knowledge-Driven Cognitive Orchestration.md
---

# 3775. MedKCO: Medical Vision-Language Pretraining via Knowledge-Driven Cognitive Orchestration

**Source type:** CVPR 2026 accepted paper
**Paper title:** MedKCO: Medical Vision-Language Pretraining via Knowledge-Driven Cognitive Orchestration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_MedKCO_Medical_Vision-Language_Pretraining_via_Knowledge-Driven_Cognitive_Orchestration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_MedKCO_Medical_Vision-Language_Pretraining_via_Knowledge-Driven_Cognitive_Orchestration_CVPR_2026_paper.pdf

## Abstract-backed summary

Medical vision-language pretraining (VLP) models have recently been investigated for their
generalization to diverse downstream tasks. However, current medical VLP methods typically force the
model to learn simple and complex concepts simultaneously. This anti-cognitive process leads to
suboptimal feature representations, especially under distribution shift. To address this limitation,
we propose a Knowledge-driven Cognitive Orchestration for Medical VLP (MedKCO) that involves both
the ordering of the pretraining data and the learning objective of vision-language contrast.
Specifically, we design a two level curriculum by incorporating diagnostic sensitivity and
intra-class sample representativeness for the ordering of the pretraining data. Moreover,
considering the inter-class similarity of medical images, we introduce a self-paced asymmetric
contrastive loss to dynamically adjust the participation of the pretraining objective. We evaluate
the proposed pretraining method on three medical imaging scenarios in multiple vision-language
downstream tasks, and compare it with several curriculum learning methods. Extensive experiments
show that our method significantly surpasses all baselines. https://github.com/Mr-Talon/MedKCO.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/medical-imaging|Medical Imaging]]
- [[concepts/medical-vision-language-learning|Medical Vision-Language Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3775 - MedKCO - Medical Vision-Language Pretraining via Knowledge-Driven Cognitive Orchestration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Chenran, Wu, Ruiqi, Zhou, Tao, Zhou, Yi

