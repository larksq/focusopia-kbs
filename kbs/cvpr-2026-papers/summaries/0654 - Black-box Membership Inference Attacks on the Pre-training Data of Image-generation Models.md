---
doc_type: short
full_text: sources/0654 - Black-box Membership Inference Attacks on the Pre-training Data of Image-generation Models.md
---

# 0654. Black-box Membership Inference Attacks on the Pre-training Data of Image-generation Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Black-box Membership Inference Attacks on the Pre-training Data of Image-generation Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qi_Black-box_Membership_Inference_Attacks_on_the_Pre-training_Data_of_Image-generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qi_Black-box_Membership_Inference_Attacks_on_the_Pre-training_Data_of_Image-generation_CVPR_2026_paper.pdf

## Abstract-backed summary

The rapid advancement of diffusion-based image generation models has raised serious concerns
regarding potential copyright and privacy infringements involving human-created data. Membership
inference attacks (MIAs) have emerged as a promising tool for identifying unauthorized data usage
during model training. Existing methods typically assess the ability of model to denoise perturbed
suspect images as an indicator of membership status. However, the discriminative power of such
features is highly dependent on the degree of model memorization and deteriorates significantly when
applied to less exposed data (e.g., pre-training data). Although several methods attempt to enhance
detection by leveraging internal model features, these features are generally inaccessible in
mainstream closed-source image generation platforms, limiting their practicality. In this paper, we
demonstrate that analyzing how a black-box diffusion model denoises a target image and corresponding
perturbed textual instructions can reveal more distinctive membership cues. Based on this insight,
we propose a black-box membership inference attack framework (named SD-MIA) that leverages a
cross-modal data perturbation mechanism to detect pre-training data in diffusion models. We conduct
extensive experiments on both a public benchmark dataset and a newly constructed dataset, each
comprising pre-training membership and non-membership samples with identical distributions.
Experimental results demonstrate that SD-MIA achieves superior performance compared to existing
baselines, including those with the unfair advantage of accessing internal model features.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0654 - Black-box Membership Inference Attacks on the Pre-training Data of Image-generation Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qi, Tao, Wang, Huili, Huang, Yuanhong, Wang, Wendan, Zhao, Lianchao, Wang, Jinrui, Qin, Zichen, Wang, Shangguang, Huang, Yongfeng

