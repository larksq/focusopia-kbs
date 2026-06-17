---
doc_type: short
full_text: sources/1381 - VGGT-ohm.md
---

# 1381. VGGT-ohm

**Source type:** CVPR 2026 accepted paper
**Paper title:** VGGT-ohm
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_VGGT-ohm_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_VGGT-ohm_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce VGGT-O, a feed-forward model for 3D reconstruction that improves accuracy, efficiency,
and capabilities for both static and dynamic scenes. Prior models such as VGGT have shown that
feed-forward 3D reconstruction is, in many cases, competitive with traditional optimization-based
methods. Here, we show that the accuracy and robustness of these models scale predictably with model
capacity and data size. To enable training 3D reconstruction models at an unprecedented scale, we
introduce architectural changes that improve training efficiency and scalability, a high-quality
data annotation pipeline that supports dynamic scenes, and a self-supervised learning protocol. We
significantly simplify VGGT's architecture by using a single dense prediction head with multi-task
supervision, removing expensive high-resolution convolutional layers, and introducing efficient
scene tokens for feature aggregation in lieu of global attention. These changes allow us to train
VGGT-O with 15 x more supervised data than prior work and to leverage vast amounts of unlabeled
videos, while requiring only ~30% of VGGT's training memory. VGGT-O achieves strong results for 3D
reconstruction of static and dynamic scenes across multiple benchmarks, e.g., improving over the
previous best camera estimation accuracy by 77% on Sintel.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]

## Source note

- [[sources/1381 - VGGT-ohm]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Jianyuan, Chen, Minghao, Zhang, Shangzhan, Karaev, Nikita, Schönberger, Johannes, Labatut, Patrick, Bojanowski, Piotr, Novotny, David, Vedaldi, Andrea, Rupprecht, Christian

