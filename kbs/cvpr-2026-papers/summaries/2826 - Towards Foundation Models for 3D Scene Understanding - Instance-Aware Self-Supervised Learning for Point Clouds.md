---
doc_type: short
full_text: sources/2826 - Towards Foundation Models for 3D Scene Understanding - Instance-Aware Self-Supervised Learning for Point Clouds.md
---

# 2826. Towards Foundation Models for 3D Scene Understanding: Instance-Aware Self-Supervised Learning for Point Clouds

**Source type:** CVPR 2026 accepted paper
**Paper title:** Towards Foundation Models for 3D Scene Understanding: Instance-Aware Self-Supervised Learning for Point Clouds
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Towards_Foundation_Models_for_3D_Scene_Understanding_Instance-Aware_Self-Supervised_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Towards_Foundation_Models_for_3D_Scene_Understanding_Instance-Aware_Self-Supervised_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in self-supervised learning (SSL) for point clouds have substantially improved 3D
scene understanding without human annotations. Existing approaches emphasize semantic awareness by
enforcing feature consistency across augmented views or by masked scene modeling. However, the
resulting representations transfer poorly to instance localization, and often require full
finetuning for strong performance. Instance awareness is a fundamental component of 3D perception,
thus bridging this gap is crucial for progressing toward true 3D foundation models that support all
downstream tasks on 3D data. In this work, we introduce PointINS, an instance-oriented
self-supervised framework that enriches point cloud representations through geometry-aware
learning.PointINS employs an orthogonal offset branch to jointly learn high-level semantic
understanding and geometric reasoning, yielding instance awareness. We identify two consistent
properties essential for robust instance localization and formulate them as complementary
regularization strategies, Offset Distribution Regularization (ODR), which aligns predicted offsets
with empirically observed geometric priors, and Spatial Clustering Regularization (SCR), which
enforces local coherence by regularizing offsets with pseudo-instance masks. Through extensive
experiments across five datasets, PointINS achieves on average +3.5% mAP improvement for indoor
instance segmentation and +4.1% PQ gain for outdoor panoptic segmentation, paving the way for
scalable 3D foundation models.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-large-multimodal-models|3D Large Multimodal Models]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Source note

- [[sources/2826 - Towards Foundation Models for 3D Scene Understanding - Instance-Aware Self-Supervised Learning for Point Clouds]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Bin, Abdelsamad, Mohamed, Zhang, Miao, Condurache, Alexandru Paul

