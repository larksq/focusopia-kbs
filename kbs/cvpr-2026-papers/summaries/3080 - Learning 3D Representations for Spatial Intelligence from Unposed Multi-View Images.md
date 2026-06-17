---
doc_type: short
full_text: sources/3080 - Learning 3D Representations for Spatial Intelligence from Unposed Multi-View Images.md
---

# 3080. Learning 3D Representations for Spatial Intelligence from Unposed Multi-View Images

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning 3D Representations for Spatial Intelligence from Unposed Multi-View Images
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_Learning_3D_Representations_for_Spatial_Intelligence_from_Unposed_Multi-View_Images_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_Learning_3D_Representations_for_Spatial_Intelligence_from_Unposed_Multi-View_Images_CVPR_2026_paper.pdf

## Abstract-backed summary

Robust 3D representation learning forms the perceptual foundation of spatial intelligence, enabling
downstream tasks in scene understanding and embodied AI. However, learning such representations
directly from unposed multi-view images remains challenging. Recent self-supervised methods attempt
to unify geometry, appearance, and semantics in a feed-forward manner, but they often suffer from
weak geometry induction, limited appearance detail, and inconsistencies between geometry and
semantics.We introduce UniSplat, a feed-forward framework designed to address these limitations
through three complementary components. First, we propose a dual-masking strategy that strengthens
geometry induction in the encoder. By masking both encoder and decoder tokens, and targeting decoder
masks toward geometry-rich regions, the model is forced to infer structural information from
incomplete visual cues, yielding geometry-aware representations even under unposed inputs.Second, we
develop a coarse-to-fine Gaussian splatting strategy that reduces appearance-semantics
inconsistencies by progressively refining the radiance field.Finally, to enforce geometric-semantic
consistency, we introduce a pose-conditioned recalibration mechanism that interrelates the outputs
of multiple heads by reprojecting predicted 3D point and semantic maps into the image plane using
estimated camera parameters, and aligning them with corresponding RGB and semantic predictions to
ensure cross-task consistency and resolving geometry-semantic mismatches. Together, these components
yield unified 3D representations that are robust to unposed, sparse-view inputs and generalize
across diverse tasks, laying a perceptual foundation for spatial intelligence.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/spatial-intelligence|Spatial Intelligence]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]

## Source note

- [[sources/3080 - Learning 3D Representations for Spatial Intelligence from Unposed Multi-View Images]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Bo, Lai, Qiuxia, Sun, Zeren, Shu, Xiangbo, Yao, Yazhou, Wang, Wenguan

