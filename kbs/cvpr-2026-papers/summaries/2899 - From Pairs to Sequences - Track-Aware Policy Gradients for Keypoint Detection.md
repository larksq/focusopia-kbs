---
doc_type: short
full_text: sources/2899 - From Pairs to Sequences - Track-Aware Policy Gradients for Keypoint Detection.md
---

# 2899. From Pairs to Sequences: Track-Aware Policy Gradients for Keypoint Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** From Pairs to Sequences: Track-Aware Policy Gradients for Keypoint Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_From_Pairs_to_Sequences_Track-Aware_Policy_Gradients_for_Keypoint_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_From_Pairs_to_Sequences_Track-Aware_Policy_Gradients_for_Keypoint_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Keypoint-based matching is a fundamental component of modern 3D vision systems, such as
Structure-from-Motion (SfM) and SLAM. Most existing learning-based methods are trained on image
pairs, a paradigm that fails to explicitly optimize for the long-term trackability of keypoints
across sequences under challenging viewpoint and illumination changes. In this paper, we reframe
keypoint detection as a sequential decision-making problem. We introduce TraqPoint, a novel,
end-to-end Reinforcement Learning (RL) framework designed to optimize the Track-quality (Traq) of
keypoints directly on image sequences. Our core innovation is a track-aware reward mechanism that
jointly encourages the consistency and distinctiveness of keypoints across multiple views, guided by
a policy gradient method. Extensive evaluations on sparse matching benchmarks, including relative
pose estimation and 3D reconstruction, demonstrate that TraqPoint significantly outperforms some
state-of-the-art keypoint detection and description methods. The code will be available at
https://github.com/xiaomi-research/traqpoint.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/slam|SLAM]]
- [[concepts/structure-from-motion|Structure from Motion]]
- [[concepts/visual-slam|Visual SLAM]]

## Source note

- [[sources/2899 - From Pairs to Sequences - Track-Aware Policy Gradients for Keypoint Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Yepeng, Li, Hao, Yang, Liwen, Li, Fangzhen, Ge, Xudi, Gu, Yuliang, Gao, Kuang, Wang, Bing, Chen, Guang, Ye, Hangjun, Xu, Yongchao

