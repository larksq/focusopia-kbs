---
doc_type: short
full_text: sources/2733 - CrossVL - Complexity-Aware Feature Routing and Paired Curriculum for Cross-View Vision-Language Detection.md
---

# 2733. CrossVL: Complexity-Aware Feature Routing and Paired Curriculum for Cross-View Vision-Language Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** CrossVL: Complexity-Aware Feature Routing and Paired Curriculum for Cross-View Vision-Language Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_CrossVL_Complexity-Aware_Feature_Routing_and_Paired_Curriculum_for_Cross-View_Vision-Language_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_CrossVL_Complexity-Aware_Feature_Routing_and_Paired_Curriculum_for_Cross-View_Vision-Language_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-language models (VLMs) enable text-guided object detection but degrade severely under
cross-view scenarios where ground and aerial viewpoints differ in altitude, scale, and spatial
layout. These geometric changes introduce systematic complexity variations between viewpoints, e.g.,
ground view images contain dense and highly occluded structures, while aerial images are sparse and
globally organized. Fixed VLM fusion mechanisms cannot handle this discrepancy. We propose CrossVL,
a framework combining Complexity-Aware Pathway Aggregation (CPA) and Paired Curriculum Learning
(PCL) for enhanced cross-view detection for VLM. CPA estimates scene complexity from multimodal
statistics and routes visual features through multiple pathways to obtain view-specific
representations. PCL leverages semantic consistency of synchronized ground-aerial pairs to provide
stable early supervision and then gradually shifts toward randomized sampling. On MAVREC, CrossVL
improves Florence-2's aerial mAP from 58.66% to 61.03% and reduces the ground-aerial performance gap
from 8.63pp to 6.65pp, while also achieving a 3.3x reduction in variance across random seeds. CPA
provides stable complexity-aware feature aggregation, and PCL enhances optimization dynamics.
Together, they demonstrate that coordinated architectural and training adaptations are crucial for
robust cross-view VLM detection.

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2733 - CrossVL - Complexity-Aware Feature Routing and Paired Curriculum for Cross-View Vision-Language Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Zhipeng, Luo, Chunbo

