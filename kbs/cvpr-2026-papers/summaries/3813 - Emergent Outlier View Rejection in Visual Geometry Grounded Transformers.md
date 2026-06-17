---
doc_type: short
full_text: sources/3813 - Emergent Outlier View Rejection in Visual Geometry Grounded Transformers.md
---

# 3813. Emergent Outlier View Rejection in Visual Geometry Grounded Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** Emergent Outlier View Rejection in Visual Geometry Grounded Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Han_Emergent_Outlier_View_Rejection_in_Visual_Geometry_Grounded_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Han_Emergent_Outlier_View_Rejection_in_Visual_Geometry_Grounded_Transformers_CVPR_2026_paper.pdf

## Abstract-backed summary

Reliable 3D reconstruction from in-the-wild image collections is often hindered by noisy
images--irrelevant inputs with little or no view overlap with others. While traditional
Structure-from-Motion pipelines handle such cases through geometric verification and outlier
rejection, feed-forward 3D reconstruction models lack these explicit mechanisms, leading to degraded
performance under in-the-wild conditions. In this paper, we discover that the existing feed-forward
reconstruction model, e.g., VGGT, despite lacking explicit outlier-rejection mechanisms or
noise-aware training, can inherently distinguish distractor images. Through an in-depth analysis
under varying proportions of synthetic distractors, we identify a specific layer that naturally
exhibits outlier-suppressing behavior. Further probing reveals that this layer encodes
discriminative internal representations that enable an effective noise-filtering capability, which
we simply leverage to perform outlier-view rejection in feed-forward 3D reconstruction without any
additional fine-tuning or supervision. Extensive experiments on both controlled and in-the-wild
datasets demonstrate that this implicit filtering mechanism is consistent and generalizes well
across diverse scenarios.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/3813 - Emergent Outlier View Rejection in Visual Geometry Grounded Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Han, Jisang, Hong, Sunghwan, Jung, Jaewoo, Jang, Wooseok, An, Honggyu, Wang, Qianqian, Kim, Seungryong, Feng, Chen

