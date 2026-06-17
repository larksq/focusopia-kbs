---
doc_type: source
venue: CVPR 2026
paper_index: 1454
---

# 1454. CLaD: Planning with Grounded Foresight via Cross-Modal Latent Dynamics

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jeong_CLaD_Planning_with_Grounded_Foresight_via_Cross-Modal_Latent_Dynamics_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jeong_CLaD_Planning_with_Grounded_Foresight_via_Cross-Modal_Latent_Dynamics_CVPR_2026_paper.pdf
- Authors: Jeong, Andrew, Kim, Jaemin, Lee, Sebin, Yoon, Sung-Eui
- Local PDF: not downloaded

## Linked summary

- [[summaries/1454 - CLaD - Planning with Grounded Foresight via Cross-Modal Latent Dynamics]]

## Concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Abstract

Robotic manipulation involves kinematic and semantic transitions that are inherently coupled via
underlying actions. However, existing approaches plan within either semantic or latent space without
explicitly aligning these cross-modal transitions. To address this, we propose CLaD, a framework
that models how proprioceptive and semantic states jointly evolve under actions through asymmetric
cross-attention that allows kinematic transitions to query semantic ones. CLaD predicts grounded
latent foresights via self-supervised objectives with EMA target encoders and auxiliary
reconstruction losses, preventing representation collapse while anchoring predictions to observable
states. Predicted foresights are modulated with observations to condition a diffusion policy for
action generation. On LIBERO-LONG benchmark, CLaD achieves 94.7% success rate, competitive with
large VLAs with significantly fewer parameters.

