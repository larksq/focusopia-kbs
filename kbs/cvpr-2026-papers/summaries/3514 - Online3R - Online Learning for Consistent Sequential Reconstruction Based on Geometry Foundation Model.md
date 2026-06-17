---
doc_type: short
full_text: sources/3514 - Online3R - Online Learning for Consistent Sequential Reconstruction Based on Geometry Foundation Model.md
---

# 3514. Online3R: Online Learning for Consistent Sequential Reconstruction Based on Geometry Foundation Model

**Source type:** CVPR 2026 accepted paper
**Paper title:** Online3R: Online Learning for Consistent Sequential Reconstruction Based on Geometry Foundation Model
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_Online3R_Online_Learning_for_Consistent_Sequential_Reconstruction_Based_on_Geometry_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_Online3R_Online_Learning_for_Consistent_Sequential_Reconstruction_Based_on_Geometry_CVPR_2026_paper.pdf

## Abstract-backed summary

We present Online3R, a new sequential reconstruction framework that is capable of adapting to new
scenes through online learning, effectively resolving inconsistency issues. Specifically, we
introduce a set of learnable lightweight visual prompts into a pretrained, frozen geometry
foundation model to capture the knowledge of new environments while preserving the fundamental
capability of the foundation model for geometry prediction. To solve the problems of missing
groundtruth and the requirement of high efficiency when updating these visual prompts at test time,
we introduce a local-global self-supervised learning strategy by enforcing the local and global
consistency constraints on predictions. The local consistency constraints are conducted on
intermediate and previously local fused results, enabling the model to be trained with high-quality
pseudo groundtruth signals; the global consistency constraints are operated on sparse keyframes
spanning long distances rather than per frame, allowing the model to learn from a consistent
prediction over a long trajectory in an efficient way. Our experiments demonstrate that Online3R
outperforms previous state-of-the-art methods on various benchmarks. Project page:
https://shunkaizhou.github.io/online3r-1.0/

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/continual-learning|Continual Learning]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]

## Source note

- [[sources/3514 - Online3R - Online Learning for Consistent Sequential Reconstruction Based on Geometry Foundation Model]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Shunkai, Yan, Zike, Xue, Fei, Wu, Dong, Deng, Yuchen, Zha, Hongbin

