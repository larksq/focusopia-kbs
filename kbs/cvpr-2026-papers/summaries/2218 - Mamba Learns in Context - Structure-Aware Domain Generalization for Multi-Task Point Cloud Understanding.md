---
doc_type: short
full_text: sources/2218 - Mamba Learns in Context - Structure-Aware Domain Generalization for Multi-Task Point Cloud Understanding.md
---

# 2218. Mamba Learns in Context: Structure-Aware Domain Generalization for Multi-Task Point Cloud Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** Mamba Learns in Context: Structure-Aware Domain Generalization for Multi-Task Point Cloud Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_Mamba_Learns_in_Context_Structure-Aware_Domain_Generalization_for_Multi-Task_Point_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_Mamba_Learns_in_Context_Structure-Aware_Domain_Generalization_for_Multi-Task_Point_CVPR_2026_paper.pdf

## Abstract-backed summary

While recent Transformer and Mamba architectures have advanced point cloud representation learning,
they are typically developed for single-task or single-domain settings. Directly applying them to
multi-task domain generalization (DG) leads to degraded performance. Transformers effectively model
global dependencies but suffer from quadratic attention cost and lack explicit structural ordering,
whereas Mamba offers linear-time recurrence yet often depends on coordinate-driven serialization,
which is sensitive to viewpoint changes and missing regions, causing structural drift and unstable
sequential modeling. In this paper, we propose Structure-Aware Domain Generalization (SADG), a
Mamba-based In-Context Learning framework that preserves structural hierarchy across domains and
tasks. We design structure-aware serialization (SAS) that generates transformation-invariant
sequences using centroid-based topology and geodesic curvature continuity. We further devise
hierarchical domain-aware modeling (HDM) that stabilizes cross-domain reasoning by consolidating
intra-domain structure and fusing inter-domain relations. At test time, we introduce a lightweight
spectral graph alignment (SGA) that shifts target features toward source prototypes in the spectral
domain without updating model parameters, ensuring structure-preserving test-time feature shifting.
In addition, we introduce MP3DObject, a real-scan object dataset for multi-task DG evaluation.
Comprehensive experiments demonstrate that the proposed approach improves structural fidelity and
consistently outperforms state-of-the-art methods across multiple tasks including reconstruction,
denoising, and registration.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]
- [[concepts/point-cloud-understanding|Point Cloud Understanding]]

## Source note

- [[sources/2218 - Mamba Learns in Context - Structure-Aware Domain Generalization for Multi-Task Point Cloud Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Jincen, Zhou, Qianyu, Li, Yuhang, Su, Kui, Wang, Meili, Chang, Jian, Zhang, Jian Jun, Lu, Xuequan

