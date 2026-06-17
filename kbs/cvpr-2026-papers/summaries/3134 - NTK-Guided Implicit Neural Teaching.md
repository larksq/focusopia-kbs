---
doc_type: short
full_text: sources/3134 - NTK-Guided Implicit Neural Teaching.md
---

# 3134. NTK-Guided Implicit Neural Teaching

**Source type:** CVPR 2026 accepted paper
**Paper title:** NTK-Guided Implicit Neural Teaching
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_NTK-Guided_Implicit_Neural_Teaching_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_NTK-Guided_Implicit_Neural_Teaching_CVPR_2026_paper.pdf

## Abstract-backed summary

Implicit Neural Representations (INRs) parameterize continuous signals via multilayer perceptrons
(MLPs), enabling compact, resolution-independent modeling for tasks like image, audio, and 3D
reconstruction. However, fitting high-resolution signals demands optimizing over millions of
coordinates, incurring prohibitive computational costs. To address it, we propose NTK-Guided
Implicit Neural Teaching (NINT), which accelerates training by dynamically selecting coordinates
that maximize global functional updates. Leveraging the Neural Tangent Kernel (NTK), NINT scores
examples by the norm of their NTK-augmented loss gradients, capturing both fitting errors and
heterogeneous leverage (self-influence and cross-coordinate coupling). This dual consideration
enables faster convergence compared to existing methods. Through extensive experiments, we
demonstrate that NINT significantly reduces training time by nearly half while maintaining or
improving representation quality, establishing state-of-the-art acceleration among recent
sampling-based strategies.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]

## Source note

- [[sources/3134 - NTK-Guided Implicit Neural Teaching]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Chen, Zuo, Wei, Cheng, Bingyang, Wang, Yikun, Kou, Wei-Bin, Wu, Yik-Chung, Wong, Ngai

