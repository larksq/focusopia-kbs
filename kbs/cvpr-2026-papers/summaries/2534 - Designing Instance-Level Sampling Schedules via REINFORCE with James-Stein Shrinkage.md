---
doc_type: short
full_text: sources/2534 - Designing Instance-Level Sampling Schedules via REINFORCE with James-Stein Shrinkage.md
---

# 2534. Designing Instance-Level Sampling Schedules via REINFORCE with James-Stein Shrinkage

**Source type:** CVPR 2026 accepted paper
**Paper title:** Designing Instance-Level Sampling Schedules via REINFORCE with James-Stein Shrinkage
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yu_Designing_Instance-Level_Sampling_Schedules_via_REINFORCE_with_James-Stein_Shrinkage_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yu_Designing_Instance-Level_Sampling_Schedules_via_REINFORCE_with_James-Stein_Shrinkage_CVPR_2026_paper.pdf

## Abstract-backed summary

Most post-training methods for text-to-image samplers focus on the model weights: either fine-tuning
the backbone for alignment or distilling it for few-step efficiency. We take a different route:
rescheduling the sampling timeline of a frozen sampler. Instead of a fixed, global schedule, we
learn instance-level (prompt- and noise-conditioned) schedules through a single-pass Dirichlet
policy. To ensure accurate gradient estimates in high-dimensional policy learning, we introduce a
novel reward baseline based on a principled James-Stein estimator; it provably achieves lower
estimation errors than commonly used variants and leads to superior results. Our rescheduled
samplers consistently improve text-image alignment including text rendering and compositional
control across modern Stable Diffusion and Flux model families.Additionally, a 5-step Flux-Dev
sampler with our schedules can attain generation quality comparable to deliberately distilled
samplers like Flux-Schnell. We thus position our scheduling framework as an emerging model-agnostic
post-training lever that unlocks additional generative potential in pretrained samplers.

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2534 - Designing Instance-Level Sampling Schedules via REINFORCE with James-Stein Shrinkage]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yu, Peiyu, Kothawade, Suraj, Xie, Sirui, Wu, Ying Nian, Fei, Hongliang

