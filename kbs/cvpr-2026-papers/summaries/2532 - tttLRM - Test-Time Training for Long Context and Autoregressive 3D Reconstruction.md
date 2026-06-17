---
doc_type: short
full_text: sources/2532 - tttLRM - Test-Time Training for Long Context and Autoregressive 3D Reconstruction.md
---

# 2532. tttLRM: Test-Time Training for Long Context and Autoregressive 3D Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** tttLRM: Test-Time Training for Long Context and Autoregressive 3D Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_tttLRM_Test-Time_Training_for_Long_Context_and_Autoregressive_3D_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_tttLRM_Test-Time_Training_for_Long_Context_and_Autoregressive_3D_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

We propose tttLRM, a novel large 3D reconstruction model that leverages a Test-Time Training (TTT)
layer to enable long-context, autoregressive 3D reconstruction with linear computational complexity,
further scaling the model's capability. Our framework efficiently compresses multiple image
observations into the fast weights of the TTT layer, forming an implicit 3D representation in the
latent space that can be decoded into various explicit formats, such as Gaussian Splats (GS) for
downstream applications. The online learning variant of our model supports progressive 3D
reconstruction and refinement from streaming observations. We demonstrate that pretraining on novel
view synthesis tasks effectively transfers to explicit 3D modeling, resulting in improved
reconstruction quality and faster convergence. Extensive experiments show that our method achieves
superior performance in feedforward 3D Gaussian reconstruction compared to state-of-the-art
approaches on both objects and scenes.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]

## Source note

- [[sources/2532 - tttLRM - Test-Time Training for Long Context and Autoregressive 3D Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Chen, Tan, Hao, Yifan, Wang, Chen, Zhiqin, Liu, Yuheng, Sunkavalli, Kalyan, Bi, Sai, Liu, Lingjie, Hu, Yiwei

