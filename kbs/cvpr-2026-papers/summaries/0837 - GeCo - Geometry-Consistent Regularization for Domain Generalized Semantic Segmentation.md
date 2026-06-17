---
doc_type: short
full_text: sources/0837 - GeCo - Geometry-Consistent Regularization for Domain Generalized Semantic Segmentation.md
---

# 0837. GeCo: Geometry-Consistent Regularization for Domain Generalized Semantic Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** GeCo: Geometry-Consistent Regularization for Domain Generalized Semantic Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zang_GeCo_Geometry-Consistent_Regularization_for_Domain_Generalized_Semantic_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zang_GeCo_Geometry-Consistent_Regularization_for_Domain_Generalized_Semantic_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision Foundation Models (VFMs) provide rich and transferable representations through large-scale
pretraining, yet their high-capacity representations remain underutilized when adapted to downstream
tasks. In Domain Generalization Semantic Segmentation (DGSS), parameter-efficient fine-tuning (PEFT)
often overfits adapters to source domain statistics and seen class boundaries, leading to
representation degradation manifested as domain bias and semantic rigidity. Existing regularization
strategies alleviate this through random perturbations, but such operations disrupt the pretrained
geometric structure, causing semantic drift and unstable generalization. We propose
Geometry-Consistent Regularization (GeCo), which extrapolates the pretrained representation space
toward the target task under structure-respected constraints, thereby preserving the inherent
generalization of VFMs while enhancing their task-specific adaptation. GeCo introduces
curvature-guided perturbation to modulate feature variation according to local manifold complexity
of the pretrained embedding space, enabling structure-aligned representation expansion.
Complementarily, a geodesic-based regularization constrains prediction shifts along smooth,
manifold-aligned trajectories, ensuring semantic continuity and stable decision behavior. Extensive
experiments demonstrate that GeCo achieves superior generalization across both closed-set and
open-set DGSS benchmarks. The code is available at https://github.com/DZhaoXd/GeCo.

## Key concepts

- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/0837 - GeCo - Geometry-Consistent Regularization for Domain Generalized Semantic Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zang, Qi, Zhao, Dong, Pu, Nan, Li, Wenjing, Zhong, Zhun, Wang, Meng

