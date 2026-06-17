---
doc_type: source
venue: ICRA 2026
paper_index: 1017
---

# 1017. AIM-SLAM: Dense Monocular SLAM Via Adaptive and Informative Multi-View Keyframe Prioritization with Foundation Model

## Provenance

- arXiv: http://arxiv.org/abs/2603.05097v3
- PDF: https://arxiv.org/pdf/2603.05097v3
- Authors: Jinwoo Jeon, Dong-Uk Seo, Eungchang Mason Lee, Hyun Myung
- Local PDF: not downloaded

## Linked summary

- [[summaries/1017 - AIM-SLAM - Dense Monocular SLAM Via Adaptive and Informative Multi-View Keyframe Prioritization with Foundation Model]]

## Concepts

- [[concepts/localization-mapping-slam|Localization Mapping SLAM]]
- [[concepts/mapping-slam|Mapping SLAM]]
- [[concepts/multi-view|Multi View]]
- [[concepts/simultaneous-localization-mapping-slam|Simultaneous Localization Mapping SLAM]]

## Abstract

Recent advances in geometric foundation models have emerged as a promising alternative for
addressing the challenge of dense reconstruction in monocular visual simultaneous localization and
mapping (SLAM). Although geometric foundation models enable SLAM to leverage variable input views,
the previous methods remain confined to two-view pairs or fixed-length inputs without sufficient
deliberation of geometric context for view selection. To tackle this problem, we propose AIM-SLAM, a
dense monocular SLAM framework that exploits an adaptive and informative multi-view keyframe
prioritization with dense pointmap predictions from visual geometry grounded transformer (VGGT).
Specifically, we introduce the selective information- and geometric-aware multi-view adaptation
(SIGMA) module, which employs voxel overlap and information gain to retrieve a candidate set of
keyframes and adaptively determine its size. Furthermore, we formulate a joint multi-view Sim(3)
optimization that enforces consistent alignment across selected views, substantially improving pose
estimation accuracy. The effectiveness of AIM-SLAM is demonstrated on real-world datasets, where it
achieves state-of-the-art pose estimation performance and accurate dense reconstruction results. Our
system supports ROS integration, with code is available at https://aimslam.github.io/.

