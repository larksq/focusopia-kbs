---
doc_type: source
venue: CVPR 2026
paper_index: 2263
---

# 2263. Egocentric Visibility-Aware Human Pose Estimation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dai_Egocentric_Visibility-Aware_Human_Pose_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dai_Egocentric_Visibility-Aware_Human_Pose_Estimation_CVPR_2026_paper.pdf
- Authors: Dai, Peng, Zhang, Yu, Yiqiang, Feng, Fan, Zhen, Zhang, Yang
- Local PDF: not downloaded

## Linked summary

- [[summaries/2263 - Egocentric Visibility-Aware Human Pose Estimation]]

## Concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-pose-estimation|Human Pose Estimation]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]

## Abstract

Egocentric human pose estimation (HPE) using a head-mounted device is crucial for various VR and AR
applications, but it faces significant challenges due to keypoint invisibility. Nevertheless, none
of the existing egocentric HPE datasets provide keypoint visibility annotations, and the existing
methods often overlook the invisibility problem, treating visible and invisible keypoints
indiscriminately during estimation. As a result, their capacity to accurately predict visible
keypoints is compromised. In this paper, we first present Eva-3M, a large-scale egocentric
visibility-aware HPE dataset comprising over 3.0M frames, with 435K of them annotated with keypoint
visibility labels. Additionally, we augment the existing EMHI dataset with keypoint visibility
annotations to further facilitate the research in this direction. Furthermore, we propose EvaPose, a
novel egocentric visibility-aware HPE method that explicitly incorporates visibility information to
enhance pose estimation accuracy. Extensive experiments validate the significant value of
ground-truth visibility labels in egocentric HPE settings, and demonstrate that our EvaPose achieves
state-of-the-art performance in both Eva-3M and EMHI datasets.

