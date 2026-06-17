---
doc_type: short
full_text: sources/1960 - SGSoft - Learning Fused Semantic-Geometric Features for 3D Shape Correspondence via Template-Guided Soft Signals.md
---

# 1960. SGSoft: Learning Fused Semantic-Geometric Features for 3D Shape Correspondence via Template-Guided Soft Signals

**Source type:** CVPR 2026 accepted paper
**Paper title:** SGSoft: Learning Fused Semantic-Geometric Features for 3D Shape Correspondence via Template-Guided Soft Signals
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yoon_SGSoft_Learning_Fused_Semantic-Geometric_Features_for_3D_Shape_Correspondence_via_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yoon_SGSoft_Learning_Fused_Semantic-Geometric_Features_for_3D_Shape_Correspondence_via_CVPR_2026_paper.pdf

## Abstract-backed summary

Learning dense correspondences across deformable 3D shapes remains a long-standing challenge due to
structural variability, non-isometric deformation, and inconsistent topology. Existing methods
typically trade off generalization, geometric fidelity, and efficiency. We address this by proposing
SGSoft, a unified intrinsic pipeline that (i) constructs a geodesic correspondence field on a
canonical template, (ii) learns multimodal dense descriptors guided by pretrained semantic priors
with this geodesic correspondence field supervision, (iii) retrieves dense correspondences in a
single feed-forward pass via nearest-neighbor search in descriptor space. This formulation enables
stable and topology-invariant supervision under large pose variation, structural differences, and
remeshing. SGSoft achieves state-of-the-art inter-category generalization while offering the best
accuracy-efficiency trade-off among prior methods. It also achieves near real-time inference without
pre-alignment, pairwise optimization, or post-refinement. Learned descriptors can be transferred
effectively to downstream tasks such as semantic segmentation and deformation transfer, establishing
a scalable and deployment-ready paradigm for dense 3D correspondence.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]

## Source note

- [[sources/1960 - SGSoft - Learning Fused Semantic-Geometric Features for 3D Shape Correspondence via Template-Guided Soft Signals]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yoon, Soyeon, Seo, Chang Wook, Shim, Hyunjung

