---
doc_type: short
full_text: sources/0069 - Grounded 3D-Aware Spatial Vision-Language Modeling.md
---

# 0069. Grounded 3D-Aware Spatial Vision-Language Modeling

**Source type:** CVPR 2026 accepted paper
**Paper title:** Grounded 3D-Aware Spatial Vision-Language Modeling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cheng_Grounded_3D-Aware_Spatial_Vision-Language_Modeling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cheng_Grounded_3D-Aware_Spatial_Vision-Language_Modeling_CVPR_2026_paper.pdf

## Abstract-backed summary

We present GR3D, a spatial vision language model equipped with three complementary grounding
capabilities--explicit 2D grounding, implicit 2D grounding, and monocular 3D grounding--within a
single framework. GR3D introduces an implicit grounding mechanism that identifies entity mentions
during generation and inserts the corresponding region tokens into the text stream, allowing the
model to reference visual evidence on the fly when producing spatial chain-of-thought responses. In
parallel, a region-prompted monocular 3D grounding design predicts 3D bounding boxes in the camera
view from grounded region queries, supported by intrinsic-aware normalization and dense geometric
supervision. Together, these grounding capabilities enable GR3D to decompose complex spatial
understanding problems into grounded 2D perception followed by 3D inference. GR3D achieves
consistent improvements across grounded and non-grounded spatial benchmarks, demonstrating grounding
as an effective inductive bias for strengthening spatial understanding in VLMs. These grounding
capabilities collectively enhance general spatial understanding beyond the grounding task itself.

## Key concepts

- [[concepts/3d-visual-grounding|3D Visual Grounding]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0069 - Grounded 3D-Aware Spatial Vision-Language Modeling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cheng, An-Chieh, Fu, Yang, Ji, Yatai, Zhu, Ligeng, Zhan, Guanqi, Zhang, Zhuoyang, Yang, Zhaojing, Han, Song, Lu, Yao, Molchanov, Pavlo, Murali, Vidya Nariyambut, Kautz, Jan, Wang, Xiaolong, Yin, Hongxu, Liu, Sifei

