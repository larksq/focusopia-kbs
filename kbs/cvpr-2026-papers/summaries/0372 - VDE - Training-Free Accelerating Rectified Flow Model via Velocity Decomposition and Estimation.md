---
doc_type: short
full_text: sources/0372 - VDE - Training-Free Accelerating Rectified Flow Model via Velocity Decomposition and Estimation.md
---

# 0372. VDE: Training-Free Accelerating Rectified Flow Model via Velocity Decomposition and Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** VDE: Training-Free Accelerating Rectified Flow Model via Velocity Decomposition and Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tan_VDE_Training-Free_Accelerating_Rectified_Flow_Model_via_Velocity_Decomposition_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tan_VDE_Training-Free_Accelerating_Rectified_Flow_Model_via_Velocity_Decomposition_and_CVPR_2026_paper.pdf

## Abstract-backed summary

Though rectified flow models have achieved remarkable performance in image, video, and 3D
generation, their practical deployments are challenged by slow inference speeds. Prior acceleration
methods reuse cached features from previous steps, which neglects the growing mismatch between
static caches and the evolving input, leading to reduced output fidelity. This work proposes
Velocity Decomposition and Estimation (VDE), a training-free acceleration method that shifts the
paradigm from caching-and-reusing to decomposing-and-estimating. Specifically, VDE decomposes the
model's velocity into components parallel and orthogonal to the input, exploiting their temporal
predictability and directional consistency for precise, input-adaptive estimation. To prevent error
accumulation, it periodically anchors the model's state via full forward passes. Extensive
experiments on image and video generation tasks demonstrate that VDE achieves substantial
acceleration with minimal loss in visual quality. Notably, VDE accelerates Flux by 3.22x and
achieves an LPIPS of 0.069 on Qwen-Image, outperforming the best baseline with a 52.2% reduction.
Code: https://github.com/Tan-Junwen/VDE

## Key concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-generation|3D Generation]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0372 - VDE - Training-Free Accelerating Rectified Flow Model via Velocity Decomposition and Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tan, Junwen, Liang, Jinglin, Chen, Hongyuan, Huang, Shuangping

