---
doc_type: short
full_text: sources/1190 - 3D sans 3D Scans - Scalable Pre-training from Video-Generated Point Clouds.md
---

# 1190. 3D sans 3D Scans: Scalable Pre-training from Video-Generated Point Clouds

**Source type:** CVPR 2026 accepted paper
**Paper title:** 3D sans 3D Scans: Scalable Pre-training from Video-Generated Point Clouds
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yamada_3D_sans_3D_Scans_Scalable_Pre-training_from_Video-Generated_Point_Clouds_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yamada_3D_sans_3D_Scans_Scalable_Pre-training_from_Video-Generated_Point_Clouds_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite recent progress in 3D self-supervised learning, collecting large-scale 3D scene scans
remains expensive and labor-intensive. In this work, we investigate whether 3D representations can
be learned from unlabeled videos recorded without any real 3D sensors. We present Laplacian-Aware
Multi-level 3D Clustering with Sinkhorn-Knopp (LAM3C), a self-supervised framework that learns from
video-generated point clouds reconstructed from unlabeled videos. We first introduce RoomTours, a
video-generated point cloud dataset constructed by collecting room-walkthrough videos from the web
(e.g., real-estate tours) and generating 49,219 scenes using an off-the-shelf feed-forward
reconstruction model. We also propose a noise-regularized loss that stabilizes representation
learning by enforcing local geometric smoothness and ensuring feature stability under noisy point
clouds. Remarkably, without using any real 3D scans, LAM3C achieves better performance than previous
self-supervised methods on indoor semantic and instance segmentation. These results suggest that
unlabeled videos represent an abundant source of data for 3D self-supervised learning. Our source
code is available at https://github.com/ryosuke-yamada/lam3c.

## Key concepts

- [[concepts/3d-large-multimodal-models|3D Large Multimodal Models]]
- [[concepts/3d-visual-grounding|3D Visual Grounding]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Source note

- [[sources/1190 - 3D sans 3D Scans - Scalable Pre-training from Video-Generated Point Clouds]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yamada, Ryousuke, Ide, Kohsuke, Fukuhara, Yoshihiro, Kataoka, Hirokatsu, Puy, Gilles, Bursuc, Andrei, Asano, Yuki M.

