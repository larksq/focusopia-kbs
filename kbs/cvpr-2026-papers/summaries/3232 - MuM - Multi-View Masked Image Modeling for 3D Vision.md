---
doc_type: short
full_text: sources/3232 - MuM - Multi-View Masked Image Modeling for 3D Vision.md
---

# 3232. MuM: Multi-View Masked Image Modeling for 3D Vision

**Source type:** CVPR 2026 accepted paper
**Paper title:** MuM: Multi-View Masked Image Modeling for 3D Vision
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Nordstrom_MuM_Multi-View_Masked_Image_Modeling_for_3D_Vision_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Nordstrom_MuM_Multi-View_Masked_Image_Modeling_for_3D_Vision_CVPR_2026_paper.pdf

## Abstract-backed summary

Self-supervised learning on images seeks to extract meaningful visual representations from unlabeled
data. When scaled to large datasets, this paradigm has achieved state-of-the-art performance and the
resulting trained models such as DINOv3 have seen widespread adoption. However, most prior efforts
are optimized for semantic understanding rather than geometric reasoning. One important exception is
Cross-View Completion, CroCo, which is a form of masked autoencoding (MAE) tailored for 3D
understanding. In this work, we continue on the path proposed by CroCo and focus on learning
features tailored for 3D vision. In a nutshell, we extend MAE to arbitrarily many views of the same
scene. By uniformly masking all views and employing a lightweight decoder with inter-frame
attention, our approach is inherently simpler and more scalable than CroCo. We evaluate the
resulting model, MuM, extensively on downstream tasks including feedforward reconstruction, dense
image matching and relative pose estimation, finding that it outperforms the state-of-the-art visual
encoders DINOv3 and CroCo v2.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]

## Source note

- [[sources/3232 - MuM - Multi-View Masked Image Modeling for 3D Vision]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Nordström, David, Edstedt, Johan, Kahl, Fredrik, Bökman, Georg

