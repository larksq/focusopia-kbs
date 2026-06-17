---
doc_type: source
venue: ICRA 2026
paper_index: 13
---

# 0013. DKPMV: Dense Keypoints Fusion from Multi-View RGB Frames for 6D Pose Estimation of Textureless Objects

## Provenance

- arXiv: http://arxiv.org/abs/2510.10933v1
- PDF: https://arxiv.org/pdf/2510.10933v1
- Authors: Jiahong Chen, Jinghao Wang, Zi Wang, Ziwen Wang, Banglei Guan, Qifeng Yu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0013 - DKPMV - Dense Keypoints Fusion from Multi-View RGB Frames for 6D Pose Estimation of Textureless Objects]]

## Concepts

- [[concepts/challenging-due|Challenging Due]]
- [[concepts/multi-view|Multi View]]
- [[concepts/pose-estimation|Pose Estimation]]
- [[concepts/state-estimation|State Estimation]]

## Abstract

6D pose estimation of textureless objects is valuable for industrial robotic applications, yet
remains challenging due to the frequent loss of depth information. Current multi-view methods either
rely on depth data or insufficiently exploit multi-view geometric cues, limiting their performance.
In this paper, we propose DKPMV, a pipeline that achieves dense keypoint-level fusion using only
multi-view RGB images as input. We design a three-stage progressive pose optimization strategy that
leverages dense multi-view keypoint geometry information. To enable effective dense keypoint fusion,
we enhance the keypoint network with attentional aggregation and symmetry-aware training, improving
prediction accuracy and resolving ambiguities on symmetric objects. Extensive experiments on the
ROBI dataset demonstrate that DKPMV outperforms state-of-the-art multi-view RGB approaches and even
surpasses the RGB-D methods in the majority of cases. The code will be available soon.

