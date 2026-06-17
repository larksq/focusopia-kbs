---
doc_type: short
full_text: sources/1019 - Flow3r - Factored Flow Prediction for Scalable Visual Geometry Learning.md
---

# 1019. Flow3r: Factored Flow Prediction for Scalable Visual Geometry Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Flow3r: Factored Flow Prediction for Scalable Visual Geometry Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cong_Flow3r_Factored_Flow_Prediction_for_Scalable_Visual_Geometry_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cong_Flow3r_Factored_Flow_Prediction_for_Scalable_Visual_Geometry_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Current feed-forward 3D/4D reconstruction systems rely on dense geometry and pose supervision -
expensive to obtain at scale and particularly scarce for dynamic real-world scenes. We present
Flow3r, a framework that augments visual geometry learning with dense 2D correspondences ('flow') as
supervision, enabling scalable training from unlabeled monocular videos. Our key insight is that the
flow prediction module should be factored: predicting flow between two images using geometry latents
from one and pose latents from the other. This factorization directly guides the learning of both
scene geometry and camera motion, and naturally extends to dynamic scenes. In controlled
experiments, we show that factored flow prediction outperforms alternative designs and that
performance scales consistently with unlabeled data. Integrating factored flow into existing visual
geometry architectures and training with 800K unlabeled videos, Flow3r achieves state-of-the-art
results across eight benchmarks spanning static and dynamic scenes, with its largest gains on
in-the-wild dynamic videos where labeled data is most scarce.

## Key concepts

- [[concepts/4d-reconstruction|4D Reconstruction]]
- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]

## Source note

- [[sources/1019 - Flow3r - Factored Flow Prediction for Scalable Visual Geometry Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cong, Zhongxiao, Zhao, Qitao, Jeon, Minsik, Tulsiani, Shubham

