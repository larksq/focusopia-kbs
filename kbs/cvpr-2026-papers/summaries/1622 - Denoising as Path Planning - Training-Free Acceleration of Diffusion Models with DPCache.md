---
doc_type: short
full_text: sources/1622 - Denoising as Path Planning - Training-Free Acceleration of Diffusion Models with DPCache.md
---

# 1622. Denoising as Path Planning: Training-Free Acceleration of Diffusion Models with DPCache

**Source type:** CVPR 2026 accepted paper
**Paper title:** Denoising as Path Planning: Training-Free Acceleration of Diffusion Models with DPCache
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cui_Denoising_as_Path_Planning_Training-Free_Acceleration_of_Diffusion_Models_with_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cui_Denoising_as_Path_Planning_Training-Free_Acceleration_of_Diffusion_Models_with_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion models have demonstrated remarkable success in image and video generation, yet their
practical deployment remains hindered by the substantial computational overhead of multi-step
iterative sampling. Among acceleration strategies, caching-based methods offer a training-free and
effective solution by reusing or predicting features across timesteps. However, existing approaches
rely on fixed or locally adaptive schedules without considering the global structure of the
denoising trajectory, often leading to error accumulation and visual artifacts. To overcome this
limitation, we propose DPCache, a novel training-free acceleration framework that formulates
diffusion sampling acceleration as a global path planning problem. DPCache constructs a Path-Aware
Cost Tensor from a small calibration set to quantify the path-dependent error of skipping timesteps
conditioned on the preceding key timestep. Leveraging this tensor, DPCache employs dynamic
programming to select an optimal sequence of key timesteps that minimizes the total path cost while
preserving trajectory fidelity. During inference, the model performs full computations only at these
key timesteps, while intermediate outputs are efficiently predicted using cached features. Extensive
experiments on DiT, FLUX, and HunyuanVideo demonstrate that DPCache achieves strong acceleration
with minimal quality loss, outperforming prior acceleration methods by +0.031 ImageReward at 4.87x
speedup and even surpassing the full-step baseline by +0.028 ImageReward at 3.54x speedup on FLUX,
validating the effectiveness of our path-aware global scheduling framework. Code is available at
https://github.com/argsss/DPCache.

## Key concepts

- [[concepts/diffusion-model-acceleration|Diffusion Model Acceleration]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-sampling-acceleration|Diffusion Sampling Acceleration]]
- [[concepts/motion-planning|Motion Planning]]

## Source note

- [[sources/1622 - Denoising as Path Planning - Training-Free Acceleration of Diffusion Models with DPCache]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cui, Bowen, Wang, Yuanbin, Xu, Huajiang, Chen, Biaolong, Zhang, Aixi, Jiang, Hao, Jin, Zhengzheng, Liu, Xu, Huang, Pipei

