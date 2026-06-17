---
doc_type: short
full_text: sources/2457 - Phased DMD - Few-step Distribution Matching Distillation via Score Matching within Subintervals.md
---

# 2457. Phased DMD: Few-step Distribution Matching Distillation via Score Matching within Subintervals

**Source type:** CVPR 2026 accepted paper
**Paper title:** Phased DMD: Few-step Distribution Matching Distillation via Score Matching within Subintervals
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fan_Phased_DMD_Few-step_Distribution_Matching_Distillation_via_Score_Matching_within_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fan_Phased_DMD_Few-step_Distribution_Matching_Distillation_via_Score_Matching_within_CVPR_2026_paper.pdf

## Abstract-backed summary

Distribution Matching Distillation (DMD) distills score-based generative models into efficient
one-step generators, without requiring a one-to-one correspondence with the sampling trajectories of
their teachers. Yet, the limited capacity of one-step distilled models compromises generative
diversity and degrades performance in complex generative tasks, e.g., generating intricate object
motions in text-to-video task. Directly extending DMD to multi-step distillation increases memory
usage and computational depth, leading to instability and reduced efficiency. While prior works
propose stochastic gradient truncation as a potential solution, we observe that it substantially
reduces the generative diversity in text-to-image generation and slows motion dynamics in video
generation, reducing performance to the level of one-step models. To address these limitations, we
propose Phased DMD, a multi-step distillation framework that bridges the idea of phase-wise
distillation with Mixture-of-Experts (MoE), reducing learning difficulty while enhancing model
capacity. Phased DMD incorporates two key ideas: progressive distribution matching and score
matching within subintervals. First, our model divides the SNR range into subintervals,
progressively refining the model to higher SNR levels, to better capture complex distributions.
Next, to ensure accurate training within each subinterval, we derive rigorous mathematical
formulations for the objective. We validate Phased DMD by distilling state-of-the-art image and
video generation models, including Qwen-Image-20B and Wan2.2-28B. Experiments demonstrate that
Phased DMD enhances motion dynamics, improves visual fidelity in video generation, and increases
output diversity in image generation. Our code and models are available at
https://x-niper.github.io/projects/Phased-DMD/.

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2457 - Phased DMD - Few-step Distribution Matching Distillation via Score Matching within Subintervals]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Fan, Xiangyu, Qiu, Zesong, Wu, Zhuguanyu, Wang, Fanzhou, Lin, Zhiqian, Ren, Tianxiang, Lin, Dahua, Gong, Ruihao, Yang, Lei

