---
doc_type: source
venue: CVPR 2026
paper_index: 2155
---

# 2155. Taming Generative Diffusion Model for Task-Oriented Infrared Imaging

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ma_Taming_Generative_Diffusion_Model_for_Task-Oriented_Infrared_Imaging_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_Taming_Generative_Diffusion_Model_for_Task-Oriented_Infrared_Imaging_CVPR_2026_paper.pdf
- Authors: Ma, Tengyu, Dai, Zhilong, Diao, Yubo, An, Guanming, Ma, Long, Liu, Jinyuan, Liu, Risheng
- Local PDF: not downloaded

## Linked summary

- [[summaries/2155 - Taming Generative Diffusion Model for Task-Oriented Infrared Imaging]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/thermal-imaging|Thermal Imaging]]

## Abstract

Infrared imaging is essential for perception in harsh environments. However, dynamically coupled
degradation factors severely impair visual quality and downstream semantic accuracy. Although
generative diffusion models provide strong image restoration priors, high computational cost and
physical inconsistency limit their application in infrared sensing. To bridge these gaps, we
reformulate infrared imaging as a single-step diffusion process, aligning degraded observations with
trajectory latent states via dynamic timestep estimation to leverage timestep-specific diffusion
priors for high-fidelity reconstruction. Meanwhile, we introduce a spectral regularization term to
enforce thermal radiation constraints and ensure physical consistency. Subsequently, a task-aware
low-rank adaptation mechanism is devised through dynamic prompting to enable efficient transfer
across downstream infrared tasks. Experiments demonstrate our method surpasses existing approaches
in restoration quality, semantic structure preservation, and task generalization. The code is
available at https://github.com/csmty/InfraredIR.

