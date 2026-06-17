---
doc_type: short
full_text: sources/3018 - FoSS - Modeling Long-Range Dependencies and Multimodal Uncertainty in Trajectory Prediction via Fourier-State Space Integration.md
---

# 3018. FoSS: Modeling Long-Range Dependencies and Multimodal Uncertainty in Trajectory Prediction via Fourier-State Space Integration

**Source type:** CVPR 2026 accepted paper
**Paper title:** FoSS: Modeling Long-Range Dependencies and Multimodal Uncertainty in Trajectory Prediction via Fourier-State Space Integration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_FoSS_Modeling_Long-Range_Dependencies_and_Multimodal_Uncertainty_in_Trajectory_Prediction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_FoSS_Modeling_Long-Range_Dependencies_and_Multimodal_Uncertainty_in_Trajectory_Prediction_CVPR_2026_paper.pdf

## Abstract-backed summary

Accurate trajectory prediction is vital for safe autonomous driving, yet existing approaches
struggle to balance modeling power and computational efficiency. Attention-based architectures incur
quadratic complexity with increasing agents, while recurrent models struggle to capture long-range
dependencies and fine-grained local dynamics. Building upon this, we present FoSS, a dual-branch
framework that unifies frequency-domain reasoning with linear-time sequence modeling. The
frequency-domain branch performs a discrete Fourier transform to decompose trajectories into
amplitude components encoding global intent and phase components capturing local variations,
followed by a progressive helix reordering module that preserves spectral order; two selective
state-space submodules, Coarse2Fine-SSM and SpecEvolve-SSM, refine spectral features with \mathcal O
(N) complexity. In parallel, a time-domain dynamic selective SSM reconstructs self-attention
behavior in linear time to retain long-range temporal context. A cross-attention layer fuses
temporal and spectral representations, while learnable queries generate multiple candidate
trajectories, and a weighted fusion head expresses motion uncertainty. Experiments on Argoverse 1
and Argoverse 2 benchmarks demonstrate that FoSS achieves state-of-the-art accuracy while reducing
computation by 22.5% and parameters by over 40%. Comprehensive ablations confirm the necessity of
each component.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/trajectory-prediction|Trajectory Prediction]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3018 - FoSS - Modeling Long-Range Dependencies and Multimodal Uncertainty in Trajectory Prediction via Fourier-State Space Integration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Yizhou, Jiang, Genze, Cheng, Yihua, Wang, Kezhi

