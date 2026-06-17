---
doc_type: short
full_text: sources/1181 - Few-Step Diffusion Sampling Through Instance-Aware Discretizations.md
---

# 1181. Few-Step Diffusion Sampling Through Instance-Aware Discretizations

**Source type:** CVPR 2026 accepted paper
**Paper title:** Few-Step Diffusion Sampling Through Instance-Aware Discretizations
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yuan_Few-Step_Diffusion_Sampling_Through_Instance-Aware_Discretizations_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yuan_Few-Step_Diffusion_Sampling_Through_Instance-Aware_Discretizations_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion and flow matching models generate high-fidelity data by simulating paths defined by
Ordinary or Stochastic Differential Equations (ODEs/SDEs), starting from a tractable prior
distribution. The probability flow ODE formulation enables the use of advanced numerical solvers to
accelerate sampling. Orthogonal yet vital to solver design is the discretization strategy. While
early approaches employed handcrafted heuristics and recent methods adopt optimization-based
techniques, most existing strategies enforce a globally shared timestep schedule across all samples.
This uniform treatment fails to account for instance-specific complexity in the generative process,
potentially limiting performance.Motivated by controlled experiments on synthetic data, which
reveals the suboptimality of global schedules under instance-specific dynamics, we propose an
instance-aware discretization framework. Our method learns to adapt timestep allocations based on
input-dependent priors, extending gradient-based discretization search to the conditional generative
setting. Empirical results across diverse settings, including synthetic data, pixel-space diffusion,
latent-space images and video flow matching models, demonstrate that our method consistently
improves generation quality with marginal tuning cost compared to training and negligible inference
overhead.

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/flow-matching|Flow Matching]]

## Source note

- [[sources/1181 - Few-Step Diffusion Sampling Through Instance-Aware Discretizations]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yuan, Liangyu, Wang, Ruoyu, Zhao, Tong, Fu, Dingwen, Lei, Mingkun, Zhu, Beier, Zhang, Chi

