---
doc_type: short
full_text: sources/3843 - RAP - Fast Feedforward Rendering-Free Attribute-Guided Primitive Importance Score Prediction for Efficient 3D Gaussian Splatting Processing.md
---

# 3843. RAP: Fast Feedforward Rendering-Free Attribute-Guided Primitive Importance Score Prediction for Efficient 3D Gaussian Splatting Processing

**Source type:** CVPR 2026 accepted paper
**Paper title:** RAP: Fast Feedforward Rendering-Free Attribute-Guided Primitive Importance Score Prediction for Efficient 3D Gaussian Splatting Processing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_RAP_Fast_Feedforward_Rendering-Free_Attribute-Guided_Primitive_Importance_Score_Prediction_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_RAP_Fast_Feedforward_Rendering-Free_Attribute-Guided_Primitive_Importance_Score_Prediction_for_CVPR_2026_paper.pdf

## Abstract-backed summary

3D Gaussian Splatting (3DGS) has emerged as a leading technology for high-quality 3D scene
reconstruction. However, the iterative refinement and densification process leads to the generation
of a large number of primitives, each contributing to the reconstruction to a substantially
different extent. Estimating primitive importance is thus crucial, both for removing redundancy
during reconstruction and for enabling efficient compression and transmission.Existing methods
typically rely on rendering-based analyses, where each primitive is evaluated through its
contribution across multiple camera viewpoints. However, such methods are 1) sensitive to the number
and selection of views; 2) rely on specialized differentiable rasterizers; and 3) have long
calculation times that grow linearly with view count, making them difficult to integrate as
plug-and-play modules, as well as resulting in limited scalability and generalization.To address
these issues, we propose RAP -- a fast feedforward Rendering-free Attribute-guided method for
efficient importance score Prediction in 3DGS. RAP infers primitive significance directly from
intrinsic Gaussian attributes and local neighborhood statistics, avoiding any rendering-based or
visibility-dependent computations. A compact MLP is trained to predict per-primitive importance
scores using a combination of rendering loss, pruning-aware loss, and significance distribution
regularization loss. After being trained on a small set of scenes, RAP generalizes effectively to
unseen data and can be seamlessly integrated into reconstruction, compression, and transmission
pipelines, providing a unified and efficient pruning solution.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/3843 - RAP - Fast Feedforward Rendering-Free Attribute-Guided Primitive Importance Score Prediction for Efficient 3D Gaussian Splatting Processing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Kaifa, Yang, Qi, Xu, Yiling, Li, Zhu

