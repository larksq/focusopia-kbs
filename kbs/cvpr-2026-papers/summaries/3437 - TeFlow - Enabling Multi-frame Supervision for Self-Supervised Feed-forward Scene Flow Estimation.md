---
doc_type: short
full_text: sources/3437 - TeFlow - Enabling Multi-frame Supervision for Self-Supervised Feed-forward Scene Flow Estimation.md
---

# 3437. TeFlow: Enabling Multi-frame Supervision for Self-Supervised Feed-forward Scene Flow Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** TeFlow: Enabling Multi-frame Supervision for Self-Supervised Feed-forward Scene Flow Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_TeFlow_Enabling_Multi-frame_Supervision_for_Self-Supervised_Feed-forward_Scene_Flow_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_TeFlow_Enabling_Multi-frame_Supervision_for_Self-Supervised_Feed-forward_Scene_Flow_Estimation_CVPR_2026_paper.pdf

## Abstract-backed summary

Self-supervised feed-forward methods for scene flow estimation offer real-time efficiency, but their
supervision from two-frame point correspondences is unreliable and often breaks down under
occlusions. Multi-frame supervision has the potential to provide more stable guidance by
incorporating motion cues from past frames, yet naive extensions of two-frame objectives are
ineffective because point correspondences vary abruptly across frames, producing inconsistent
signals.In the paper, we present TeFlow, enabling multi-frame supervision for feed-forward models by
mining temporally consistent supervision. TeFlow introduces a temporal ensembling strategy that
forms reliable supervisory signals by aggregating the most temporally consistent motion cues from a
candidate pool built across multiple frames.Extensive evaluations demonstrate that TeFlow
establishes a new state-of-the-art for self-supervised feed-forward methods, achieving performance
gains of up to 33% on the challenging Argoverse 2 and nuScenes datasets. Our method performs on par
with leading optimization-based methods, yet speeds up 150 times. The code is open-sourced at
https://github.com/Kin-Zhang/TeFlow along with trained model weights.

## Key concepts

- [[concepts/scene-flow-estimation|Scene Flow Estimation]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Source note

- [[sources/3437 - TeFlow - Enabling Multi-frame Supervision for Self-Supervised Feed-forward Scene Flow Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Qingwen, Jiang, Chenhan, Zhu, Xiaomeng, Miao, Yunqi, Zhang, Yushan, Andersson, Olov, Jensfelt, Patric

