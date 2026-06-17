---
doc_type: short
full_text: sources/0332 - MoECLIP - Patch-Specialized Experts for Zero-shot Anomaly Detection.md
---

# 0332. MoECLIP: Patch-Specialized Experts for Zero-shot Anomaly Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** MoECLIP: Patch-Specialized Experts for Zero-shot Anomaly Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Park_MoECLIP_Patch-Specialized_Experts_for_Zero-shot_Anomaly_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Park_MoECLIP_Patch-Specialized_Experts_for_Zero-shot_Anomaly_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

The CLIP model's outstanding generalization has driven recent success in Zero-Shot Anomaly Detection
(ZSAD) for detecting anomalies in unseen categories. The core challenge in ZSAD is to specialize the
model for anomaly detection tasks while preserving CLIP's powerful generalization capability.
Existing approaches attempting to solve this challenge share the fundamental limitation of a
patch-agnostic design that processes all patches monolithically without regard for their unique
characteristics. To address this limitation, we propose MoECLIP, a Mixture-of-Experts (MoE)
architecture for the ZSAD task, which achieves patch-level adaptation by dynamically routing each
image patch to a specialized Low-Rank Adaptation (LoRA) expert based on its unique characteristics.
Furthermore, to prevent functional redundancy among the LoRA experts, we introduce (1) Frozen
Orthogonal Feature Separation (FOFS), which orthogonally separates the input feature space to force
experts to focus on distinct information, and (2) a simplex equiangular tight frame (ETF) loss to
regulate the expert outputs to form maximally equiangular representations. Comprehensive
experimental results across 14 benchmark datasets spanning industrial and medical domains
demonstrate that MoECLIP outperforms existing state-of-the-art methods. The code is available at
https://github.com/CoCoRessa/MoECLIP.

## Key concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]
- [[concepts/zero-shot-anomaly-detection|Zero-Shot Anomaly Detection]]

## Source note

- [[sources/0332 - MoECLIP - Patch-Specialized Experts for Zero-shot Anomaly Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Park, Jun Yeong, Seo, JunYoung, Kang, Minji, Park, Yu Rang

