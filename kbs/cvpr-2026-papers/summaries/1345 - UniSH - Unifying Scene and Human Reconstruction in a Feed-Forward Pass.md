---
doc_type: short
full_text: sources/1345 - UniSH - Unifying Scene and Human Reconstruction in a Feed-Forward Pass.md
---

# 1345. UniSH: Unifying Scene and Human Reconstruction in a Feed-Forward Pass

**Source type:** CVPR 2026 accepted paper
**Paper title:** UniSH: Unifying Scene and Human Reconstruction in a Feed-Forward Pass
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_UniSH_Unifying_Scene_and_Human_Reconstruction_in_a_Feed-Forward_Pass_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_UniSH_Unifying_Scene_and_Human_Reconstruction_in_a_Feed-Forward_Pass_CVPR_2026_paper.pdf

## Abstract-backed summary

We present UniSH, a unified, feed-forward framework for joint metric-scale 3D scene and human
reconstruction. A key challenge in this domain is the scarcity of large-scale, annotated real-world
data, forcing a reliance on synthetic datasets. This reliance introduces a significant sim-to-real
domain gap, leading to poor generalization, low-fidelity human geometry, and poor alignment on
in-the-wild videos. To address this, we propose an innovative training paradigm that effectively
leverages unlabeled in-the-wild data. Our framework bridges strong, disparate priors from scene
reconstruction and HMR, and is trained with two core components: (1) a robust distillation strategy
to refine human surface details by distilling high-frequency details from an expert depth model, and
(2) a two-stage supervision scheme, which first learns coarse localization on synthetic data, then
fine-tunes on real data by directly optimizing the geometric correspondence between the SMPL mesh
and the human point cloud. This approach enables our feed-forward model to jointly recover
high-fidelity scene geometry, human point clouds, camera parameters, and coherent, metric-scale SMPL
bodies, all in a single forward pass. Extensive experiments demonstrate that our model achieves
state-of-the-art performance on human-centric scene reconstruction and delivers highly competitive
results on global human motion estimation, comparing favorably against both optimization-based
frameworks and HMR-only methods. Project page: https://murphylmf.github.io/UniSH/.

## Key concepts

- [[concepts/3d-avatar-reconstruction|3D Avatar Reconstruction]]
- [[concepts/3d-human-reconstruction|3D Human Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/1345 - UniSH - Unifying Scene and Human Reconstruction in a Feed-Forward Pass]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Mengfei, Li, Peng, Zhang, Zheng, Lu, Jiahao, Zhao, Chengfeng, Xue, Wei, Liu, Qifeng, Peng, Sida, Zhang, Wenxiao, Luo, Wenhan, Liu, Yuan, Guo, Yike

