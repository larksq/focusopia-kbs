---
doc_type: short
full_text: sources/1265 - Aesthetic Camera Viewpoint Suggestion with 3D Aesthetic Field.md
---

# 1265. Aesthetic Camera Viewpoint Suggestion with 3D Aesthetic Field

**Source type:** CVPR 2026 accepted paper
**Paper title:** Aesthetic Camera Viewpoint Suggestion with 3D Aesthetic Field
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tang_Aesthetic_Camera_Viewpoint_Suggestion_with_3D_Aesthetic_Field_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_Aesthetic_Camera_Viewpoint_Suggestion_with_3D_Aesthetic_Field_CVPR_2026_paper.pdf

## Abstract-backed summary

The aesthetic quality of a scene depends strongly on camera viewpoint. Existing approaches for
aesthetic viewpoint suggestion are either single-view adjustments, predicting limited camera
adjustments from a single image without understanding scene geometry, or 3D exploration approaches,
which rely on dense captures or prebuilt 3D environments coupled with costly reinforcement learning
(RL) searches. In this work, we introduce the notion of 3D aesthetic field that enables
geometry-grounded aesthetic reasoning in 3D with sparse captures, allowing efficient viewpoint
suggestions in contrast to costly RL searches. We opt to learn this 3D aesthetic field using a
feedforward 3D Gaussian Splatting network that distills high-level aesthetic knowledge from a
pretrained 2D aesthetic model into 3D space, enabling aesthetic prediction for novel viewpoints from
only sparse input views. Building on this field, we propose a two-stage search pipeline that
combines coarse viewpoint sampling with gradient-based refinement, efficiently identifying
aesthetically appealing viewpoints without dense captures or RL exploration. Extensive experiments
show that our method consistently suggests viewpoints with superior framing and composition compared
to existing approaches, establishing a new direction toward 3D-aware aesthetic modeling.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/1265 - Aesthetic Camera Viewpoint Suggestion with 3D Aesthetic Field]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tang, Sheyang, Sarvestani, Armin Shafiee, Xu, Jialu, Xu, Xiaoyu, Wang, Zhou

