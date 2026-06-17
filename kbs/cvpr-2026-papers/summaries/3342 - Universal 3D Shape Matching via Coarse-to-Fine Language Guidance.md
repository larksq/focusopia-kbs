---
doc_type: short
full_text: sources/3342 - Universal 3D Shape Matching via Coarse-to-Fine Language Guidance.md
---

# 3342. Universal 3D Shape Matching via Coarse-to-Fine Language Guidance

**Source type:** CVPR 2026 accepted paper
**Paper title:** Universal 3D Shape Matching via Coarse-to-Fine Language Guidance
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiao_Universal_3D_Shape_Matching_via_Coarse-to-Fine_Language_Guidance_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiao_Universal_3D_Shape_Matching_via_Coarse-to-Fine_Language_Guidance_CVPR_2026_paper.pdf

## Abstract-backed summary

Establishing dense correspondences between shapes is a crucial task in computer vision and graphics,
while prior approaches depend on near-isometric assumptions and homogeneous subject types (i.e.,
only operate for human shapes). However, building semantic correspondences for cross-category
objects remains challenging and has received relatively little attention. To achieve this, we
propose UniMatch, a semantic-aware, coarse-to-fine framework for constructing dense semantic
correspondences between strongly non-isometric shapes without restricting object categories. The key
insight is to lift "coarse" semantic cues into "fine" correspondence, which is achieved through two
stages. In the "coarse" stage, we perform class-agnostic 3D segmentation to obtain non-overlapping
semantic parts and prompt multimodal large language models (MLLMs) to identify part names. Then, we
employ pretrained vision language models (VLMs) to extract text embeddings, enabling the
construction of matched semantic parts. In the "fine" stage, we leverage these coarse
correspondences to guide the learning of dense correspondences through a dedicated rank-based
contrastive scheme. Thanks to class-agnostic segmentation, language guiding, and rank-based
contrastive learning, our method is versatile for universal object categories and requires no
predefined part proposals, enabling universal matching for inter-class and non-isometric shapes.
Extensive experiments demonstrate UniMatch consistently outperforms competing methods in various
challenging scenarios.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3342 - Universal 3D Shape Matching via Coarse-to-Fine Language Guidance]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xiao, Qinfeng, Mei, Guofeng, Yang, Bo, Zhang, Liying, Zhang, Jian, Yick, Kit-lun

