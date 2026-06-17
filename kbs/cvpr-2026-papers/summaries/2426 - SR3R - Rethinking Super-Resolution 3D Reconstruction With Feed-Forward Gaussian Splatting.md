---
doc_type: short
full_text: sources/2426 - SR3R - Rethinking Super-Resolution 3D Reconstruction With Feed-Forward Gaussian Splatting.md
---

# 2426. SR3R: Rethinking Super-Resolution 3D Reconstruction With Feed-Forward Gaussian Splatting

**Source type:** CVPR 2026 accepted paper
**Paper title:** SR3R: Rethinking Super-Resolution 3D Reconstruction With Feed-Forward Gaussian Splatting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Feng_SR3R_Rethinking_Super-Resolution_3D_Reconstruction_With_Feed-Forward_Gaussian_Splatting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Feng_SR3R_Rethinking_Super-Resolution_3D_Reconstruction_With_Feed-Forward_Gaussian_Splatting_CVPR_2026_paper.pdf

## Abstract-backed summary

3D super-resolution (3DSR) aims to reconstruct high-resolution (HR) 3D scenes from low-resolution
(LR) multi-view images. Existing methods rely on dense LR inputs and per-scene optimization, which
restricts the high-frequency priors for constructing HR 3D Gaussian Splatting (3DGS) to those
inherited from pretrained 2D super-resolution (2DSR) models. This severely limits reconstruction
fidelity, cross-scene generalization, and real-time usability. We propose to reformulate 3DSR as a
direct feed-forward mapping from sparse LR views to HR 3DGS representations, enabling the model to
autonomously learn 3D-specific high-frequency geometry and appearance from large-scale, multi-scene
data. This fundamentally changes how 3DSR acquires high-frequency knowledge and enables robust
generalization to unseen scenes. Specifically, we introduce SR3R, a feed-forward framework that
directly predicts HR 3DGS representations from sparse LR views via the learned mapping network. To
further enhance reconstruction fidelity, we introduce Gaussian offset learning and feature
refinement, which stabilize reconstruction and sharpen high-frequency details. SR3R is plug-and-play
and can be paired with any feed-forward 3DGS reconstruction backbone: the backbone provides an LR
3DGS scaffold, and SR3R upscales it to an HR 3DGS. Extensive experiments across three 3D benchmarks
demonstrate that SR3R surpasses state-of-the-art (SOTA) 3DSR methods and achieves strong zero-shot
generalization, even outperforming SOTA per-scene optimization methods on unseen scenes.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/image-super-resolution|Image Super-Resolution]]

## Source note

- [[sources/2426 - SR3R - Rethinking Super-Resolution 3D Reconstruction With Feed-Forward Gaussian Splatting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Feng, Xiang, Wang, Xiangbo, Zhong, Tieshi, Wang, Chengkai, Zhao, Yiting, Xu, Tianxiang, Kuang, Zhenzhong, Qin, Feiwei, Yin, Xuefei, Zhu, Yanming

