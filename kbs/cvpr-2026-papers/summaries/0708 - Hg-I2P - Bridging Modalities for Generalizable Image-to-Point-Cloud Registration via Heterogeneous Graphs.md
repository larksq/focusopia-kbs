---
doc_type: short
full_text: sources/0708 - Hg-I2P - Bridging Modalities for Generalizable Image-to-Point-Cloud Registration via Heterogeneous Graphs.md
---

# 0708. Hg-I2P: Bridging Modalities for Generalizable Image-to-Point-Cloud Registration via Heterogeneous Graphs

**Source type:** CVPR 2026 accepted paper
**Paper title:** Hg-I2P: Bridging Modalities for Generalizable Image-to-Point-Cloud Registration via Heterogeneous Graphs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/An_Hg-I2P_Bridging_Modalities_for_Generalizable_Image-to-Point-Cloud_Registration_via_Heterogeneous_Graphs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/An_Hg-I2P_Bridging_Modalities_for_Generalizable_Image-to-Point-Cloud_Registration_via_Heterogeneous_Graphs_CVPR_2026_paper.pdf

## Abstract-backed summary

Image-to-point-cloud (I2P) registration aims to align 2D images with 3D point clouds by establishing
reliable 2D-3D correspondences. The drastic modality gap between images and point clouds makes it
challenging to learn features that are both discriminative and generalizable, leading to severe
performance drops in unseen scenarios. We address this challenge by introducing a heterogeneous
graph that enables refining both cross-modal features and correspondences within a unified
architecture. The proposed graph represents a mapping between segmented 2D and 3D regions, which
enhances cross-modal feature interaction and thus improves feature discriminability. In addition,
modeling the consistency among vertices and edges within the graph enables pruning of unreliable
correspondences. Building on these insights, we propose a heterogeneous graph embedded I2P
registration method, termed Hg-I2P. It learns a heterogeneous graph by mining multi-path feature
relationships, adapts features under the guidance of heterogeneous edges, and prunes correspondences
using graph-based projection consistency. Experiments on six indoor and outdoor benchmarks under
cross-domain setups demonstrate that Hg-I2P significantly outperforms existing methods in both
generalization and accuracy. Code is released on https://github.com/anpei96/hg-i2p-demo.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]
- [[concepts/point-cloud-understanding|Point Cloud Understanding]]
- [[concepts/visual-correspondence|Visual Correspondence]]

## Source note

- [[sources/0708 - Hg-I2P - Bridging Modalities for Generalizable Image-to-Point-Cloud Registration via Heterogeneous Graphs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: An, Pei, Ding, Junfeng, Yang, Jiaqi, Wang, Yulong, Ma, Jie, Nan, Liangliang

