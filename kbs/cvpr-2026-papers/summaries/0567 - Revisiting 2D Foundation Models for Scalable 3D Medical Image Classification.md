---
doc_type: short
full_text: sources/0567 - Revisiting 2D Foundation Models for Scalable 3D Medical Image Classification.md
---

# 0567. Revisiting 2D Foundation Models for Scalable 3D Medical Image Classification

**Source type:** CVPR 2026 accepted paper
**Paper title:** Revisiting 2D Foundation Models for Scalable 3D Medical Image Classification
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Revisiting_2D_Foundation_Models_for_Scalable_3D_Medical_Image_Classification_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Revisiting_2D_Foundation_Models_for_Scalable_3D_Medical_Image_Classification_CVPR_2026_paper.pdf

## Abstract-backed summary

3D medical image classification is essential to modern clinical workflows. Medical foundation models
(FMs) have emerged as a promising approach for scaling to new tasks, yet current research suffers
from three critical pitfalls: data-regime bias, suboptimal adaptation, and insufficient task
coverage. In this paper, we address these pitfalls and introduce AnyMC3D, a scalable 3D classifier
adapted from 2D FMs. It allows efficient scaling to new tasks by adding only lightweight plugins (
1M parameters per task) to a single frozen backbone. Besides, this versatile framework also supports
multi-view inputs, auxiliary pixel-level supervision, and interpretable heatmap generation. We
establish a comprehensive benchmark of 12 tasks covering diverse pathologies, anatomies, and
modalities and systematically evaluate state-of-the-art 3D classification techniques. Our analysis
reveals several key insights: (1) effective adaptation is critical to unlock FM potential, (2)
general-purpose FMs can match medical-specific FMs if properly adapted, and (3) 2D-based methods
surpass 3D architectures for 3D classification. For the first time, we demonstrate the feasibility
of achieving state-of-the-art performance across diverse applications using a single scalable
framework (e.g., 1st place in the *** challenge), eliminating the need for separate task-specific 3D
models.

## Key concepts

- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/0567 - Revisiting 2D Foundation Models for Scalable 3D Medical Image Classification]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Han, Georgescu, Bogdan, Zhang, Yanbo, Yoo, Youngjin, Baumgartner, Michael, Gao, Riqiang, Wang, Jianing, Zhao, Gengyan, Gibson, Eli, Comaniciu, Dorin, Grbic, Sasa

