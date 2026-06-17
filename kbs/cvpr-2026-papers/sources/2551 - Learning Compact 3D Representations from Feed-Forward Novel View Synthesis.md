---
doc_type: source
venue: CVPR 2026
paper_index: 2551
---

# 2551. Learning Compact 3D Representations from Feed-Forward Novel View Synthesis

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/An_Learning_Compact_3D_Representations_from_Feed-Forward_Novel_View_Synthesis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/An_Learning_Compact_3D_Representations_from_Feed-Forward_Novel_View_Synthesis_CVPR_2026_paper.pdf
- Authors: An, Honggyu, Jung, Jaewoo, Kim, Mungyeom, Kim, Chaehyun, Jeon, Minkyeong, Han, Jisang, Fukuda, Kazumi, Narihira, Takuya, Ko, Hyunah, Kim, Junsu, Hong, Sunghwan, Mitsufuji, Yuki, Kim, Seungryong
- Local PDF: not downloaded

## Linked summary

- [[summaries/2551 - Learning Compact 3D Representations from Feed-Forward Novel View Synthesis]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]

## Abstract

Reconstructing and understanding 3D scenes from unposed sparse views in a feed-forward manner
remains as a challenging task in 3D computer vision. Recent approaches use per-pixel 3D Gaussian
Splatting for reconstruction, followed by a 2D-to-3D feature lifting stage for scene understanding.
However, they generate excessive redundant Gaussians, causing high memory overhead and sub-optimal
multi-view feature aggregation, leading to degraded novel view synthesis and scene understanding
performance. We propose C3G, a novel feed-forward framework that estimates compact 3D Gaussians only
at essential spatial locations, minimizing redundancy while enabling effective feature lifting. We
introduce learnable tokens that aggregate multi-view features through self-attention to guide
Gaussian generation, ensuring each Gaussian integrates relevant visual features across views. We
then exploit the learned attention patterns for Gaussian decoding to efficiently lift features.
Extensive experiments on pose-free novel view synthesis, 3D open-vocabulary segmentation, and
view-invariant feature aggregation demonstrate our approach's effectiveness. Results show that a
compact yet geometrically meaningful representation is sufficient for high-quality scene
reconstruction and understanding, achieving superior memory efficiency and feature fidelity compared
to existing methods.

