---
doc_type: short
full_text: sources/1642 - Time-Aware One Step Diffusion Network for Real-World Image Super-Resolution.md
---

# 1642. Time-Aware One Step Diffusion Network for Real-World Image Super-Resolution

**Source type:** CVPR 2026 accepted paper
**Paper title:** Time-Aware One Step Diffusion Network for Real-World Image Super-Resolution
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Time-Aware_One_Step_Diffusion_Network_for_Real-World_Image_Super-Resolution_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Time-Aware_One_Step_Diffusion_Network_for_Real-World_Image_Super-Resolution_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion-based real-world image super-resolution (Real-ISR) methods have demonstrated impressive
performance. To achieve efficient Real-ISR, many works employ Variational Score Distillation (VSD)
to distill a pre-trained stable-diffusion (SD) model for one-step SR with a fixed timestep. However,
since SD performs different generative priors at different timesteps, a fixed timestep is difficult
for these methods to fully leverage the generative priors in SD, leading to suboptimal performance.
To address this issue, we propose a Time-Aware one-step Diffusion Network for Real-ISR (TADSR). We
first introduce a Time-Aware VAE Encoder, which projects the same image into different latent
features based on timesteps. Through joint dynamic variation of timesteps and latent features, the
student model can better align with the input pattern distribution of the pre-trained SD, thereby
enabling more effective utilization of SD's generative capabilities. To better activate the
generative prior of SD at different timesteps, we propose a Time-Aware VSD loss that bridges the
timesteps of the student model and those of the teacher model, thereby producing more consistent
generative prior guidance conditioned on timesteps. Additionally, though utilizing the generative
prior in SD at different timesteps, our method can naturally achieve controllable trade-offs between
fidelity and realism by changing the timestep. Experimental results demonstrate that our method
achieves both state-of-the-art performance and controllable SR results with only a single step. The
source code is released at https://github.com/zty557/TADSR

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/image-super-resolution|Image Super-Resolution]]

## Source note

- [[sources/1642 - Time-Aware One Step Diffusion Network for Real-World Image Super-Resolution]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Tianyi, Duan, Zheng-Peng, Guo, Chun-Le, Jiang, Peng-Tao, Li, Bo, Cheng, Ming-Ming, Li, Chongyi

