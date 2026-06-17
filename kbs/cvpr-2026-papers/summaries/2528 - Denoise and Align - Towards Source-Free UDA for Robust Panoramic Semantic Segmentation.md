---
doc_type: short
full_text: sources/2528 - Denoise and Align - Towards Source-Free UDA for Robust Panoramic Semantic Segmentation.md
---

# 2528. Denoise and Align: Towards Source-Free UDA for Robust Panoramic Semantic Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Denoise and Align: Towards Source-Free UDA for Robust Panoramic Semantic Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chang_Denoise_and_Align_Towards_Source-Free_UDA_for_Robust_Panoramic_Semantic_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chang_Denoise_and_Align_Towards_Source-Free_UDA_for_Robust_Panoramic_Semantic_CVPR_2026_paper.pdf

## Abstract-backed summary

Panoramic semantic segmentation is pivotal for comprehensive 360deg scene understanding in critical
applications like autonomous driving and virtual reality. However, progress in this domain is
constrained by two key challenges: the severe geometric distortions inherent in panoramic
projections and the prohibitive cost of dense annotation. While Unsupervised Domain Adaptation (UDA)
from label-rich pinhole-camera datasets offers a viable alternative, many real-world tasks impose a
stricter source-free (SFUDA) constraint where source data is inaccessible for privacy or proprietary
reasons. This constraint significantly amplifies the core problems of domain shift, leading to
unreliable pseudo-labels and dramatic performance degradation, particularly for minority classes. To
overcome these limitations, we propose the DAPASS framework. DAPASS introduces two synergistic
modules to robustly transfer knowledge without source data. First, our Panoramic Confidence-Guided
Denoising (PCGD) module generates high-fidelity, class-balanced pseudo-labels by enforcing
perturbation consistency and incorporating neighborhood-level confidence to filter noise. Second, a
Contextual Resolution Adversarial Module (CRAM) explicitly addresses scale variance and distortion
by adversarially aligning fine-grained details from high-resolution crops with global semantics from
low-resolution contexts. DAPASS achieves state-of-the-art performances on outdoor
(Cityscapes-to-DensePASS) and indoor (Stanford2D3D) benchmarks, yielding 55.04% (+2.05%) and 70.38%
(+1.54%) mIoU, respectively.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Source note

- [[sources/2528 - Denoise and Align - Towards Source-Free UDA for Robust Panoramic Semantic Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chang, Yaowen, Cao, Zhen, Zheng, Xu, Mi, Xiaoxin, Dong, Zhen

