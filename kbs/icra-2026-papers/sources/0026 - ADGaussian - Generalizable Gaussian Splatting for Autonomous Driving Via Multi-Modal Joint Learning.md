---
doc_type: source
venue: ICRA 2026
paper_index: 26
---

# 0026. ADGaussian: Generalizable Gaussian Splatting for Autonomous Driving Via Multi-Modal Joint Learning

## Provenance

- arXiv: http://arxiv.org/abs/2504.00437v2
- PDF: https://arxiv.org/pdf/2504.00437v2
- Authors: Qi Song, Chenghong Li, Haotong Lin, Sida Peng, Rui Huang
- Local PDF: not downloaded

## Linked summary

- [[summaries/0026 - ADGaussian - Generalizable Gaussian Splatting for Autonomous Driving Via Multi-Modal Joint Learning]]

## Concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-multi|Autonomous Multi]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/multi-modal|Multi Modal]]

## Abstract

We present a novel approach, termed ADGaussian, for generalizable street scene reconstruction. The
proposed method enables high-quality rendering from merely single-view input. Unlike prior Gaussian
Splatting methods that primarily focus on geometry refinement, we emphasize the importance of joint
optimization of image and depth features for accurate Gaussian prediction. To this end, we first
incorporate sparse LiDAR depth as an additional input modality, formulating the Gaussian prediction
process as a joint learning framework of visual information and geometric clue. Furthermore, we
propose a Multi-modal Feature Matching strategy coupled with a Multi-scale Gaussian Decoding model
to enhance the joint refinement of multi-modal features, thereby enabling efficient multi-modal
Gaussian learning. Extensive experiments on Waymo and KITTI demonstrate that our ADGaussian achieves
state-of-the-art performance and exhibits superior zero-shot generalization capabilities in
novel-view shifting.

