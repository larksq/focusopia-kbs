---
doc_type: source
venue: CVPR 2026
paper_index: 1412
---

# 1412. Pip-Stereo: Progressive Iterations Pruner for Iterative Optimization based Stereo Matching

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zheng_Pip-Stereo_Progressive_Iterations_Pruner_for_Iterative_Optimization_based_Stereo_Matching_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zheng_Pip-Stereo_Progressive_Iterations_Pruner_for_Iterative_Optimization_based_Stereo_Matching_CVPR_2026_paper.pdf
- Authors: Zheng, Jintu, Liu, Qizhe, Xu, Huangxin, Chen, Zhuojie
- Local PDF: not downloaded

## Linked summary

- [[summaries/1412 - Pip-Stereo - Progressive Iterations Pruner for Iterative Optimization based Stereo Matching]]

## Concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/visual-correspondence|Visual Correspondence]]

## Abstract

While iterative stereo matching achieves high accuracy, its dependence on Recurrent Neural Networks
(RNN) hinders edge deployment, a challenge underexplored in existing researches. We analyze
iterative refinement and reveal that disparity updates are spatially sparse and temporally
redundant. First, we introduce a progressive iteration pruning strategy that suppresses redundant
update steps, effectively collapsing the recursive computation into a near-single-pass inference.
Second, we propose a collaborative monocular prior transfer framework that implicitly embeds depth
priors without requiring a dedicated monocular encoder, thereby eliminating its associated
computational burden. Third, we develop FlashGRU, a hardware-aware RNN operator leveraging
structured sparsity and I/O-conscious design, achieving a 7.28xspeedup, 76.6% memory peak reduction
and 80.9% global memory requests reduction over natvie ConvGRUs under 2K resolution. Our PipStereo
enables real-time, high-fidelity stereo matching on edge hardware: it processes 320x640 frames in
just 75ms on an NVIDIA Jetson Orin NX (FP16) and 19ms on RTX 4090, matching the accuracy of large
iterative based models, and our generalization ability and accuracy far exceeds that of existing
real-time methods.

