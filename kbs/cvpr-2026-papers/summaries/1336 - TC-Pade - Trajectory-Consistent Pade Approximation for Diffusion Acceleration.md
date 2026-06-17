---
doc_type: short
full_text: sources/1336 - TC-Pade - Trajectory-Consistent Pade Approximation for Diffusion Acceleration.md
---

# 1336. TC-Pade: Trajectory-Consistent Pade Approximation for Diffusion Acceleration

**Source type:** CVPR 2026 accepted paper
**Paper title:** TC-Pade: Trajectory-Consistent Pade Approximation for Diffusion Acceleration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_TC-Pade_Trajectory-Consistent_Pade_Approximation_for_Diffusion_Acceleration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_TC-Pade_Trajectory-Consistent_Pade_Approximation_for_Diffusion_Acceleration_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite achieving state-of-the-art generation quality, diffusion models are hindered by the
substantial computational burden of their iterative sampling process. While feature caching
techniques achieve effective acceleration at higher step counts (e.g., 50 steps), they exhibit
critical limitations in the practical low-step regime of 20-30 steps. As the interval between steps
increases, polynomial-based extrapolators like TaylorSeer suffer from error accumulation and
trajectory drift. Meanwhile, conventional caching strategies often overlook the distinct dynamical
properties of different denoising phases. To address these challenges, we propose
Trajectory-Consistent Pade(TC-Pade) approximation, a feature prediction framework grounded in Pade
approximation. By modeling feature evolution through rational functions, our approach captures
asymptotic and transitional behaviors more accurately than Taylor-based methods. To enable stable
and trajectory-consistent sampling under reduced step counts, TC-Pade incorporates (1) adaptive
coefficient modulation that leverages historical cached residuals to detect subtle trajectory
transitions, and (2) step-aware prediction strategies tailored to the distinct dynamics of early,
mid, and late sampling stages. Extensive experiments on DiT-XL/2, FLUX.1-dev, and Wan2.1 across both
image and video generation demonstrate the effectiveness of TC-Pade. For instance, TC-Pade achieves
2.88xacceleration on FLUX.1-dev and 1.72xon Wan2.1 while maintaining high quality across FID, CLIP,
Aesthetic, and VBench-2.0 metrics, substantially outperforming existing feature caching methods.

## Key concepts

- [[concepts/diffusion-model-acceleration|Diffusion Model Acceleration]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-sampling-acceleration|Diffusion Sampling Acceleration]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1336 - TC-Pade - Trajectory-Consistent Pade Approximation for Diffusion Acceleration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: He, Shaoxuan, Cui, Benlei, Huang, Bukun, Ye, Zhizeng, Sun, Yunyun, Huang, Longtao, Xue, Hui, Yang, Yang, Hong, Haiwen, Tang, Jingqun, Zhao, Zhou

