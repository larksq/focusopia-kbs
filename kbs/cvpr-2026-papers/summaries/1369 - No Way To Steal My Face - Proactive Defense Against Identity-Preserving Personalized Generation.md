---
doc_type: short
full_text: sources/1369 - No Way To Steal My Face - Proactive Defense Against Identity-Preserving Personalized Generation.md
---

# 1369. No Way To Steal My Face: Proactive Defense Against Identity-Preserving Personalized Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** No Way To Steal My Face: Proactive Defense Against Identity-Preserving Personalized Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiong_No_Way_To_Steal_My_Face_Proactive_Defense_Against_Identity-Preserving_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiong_No_Way_To_Steal_My_Face_Proactive_Defense_Against_Identity-Preserving_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in diffusion models have enabled high-fidelity, identity-preserving image generation
for personalized applications such as digital avatars and virtual try-on systems. However, their
reliance on sensitive facial reference images raises growing privacy concerns. Existing defense
mechanisms are primarily designed for training-based personalization and struggle to generalize to
emerging training-free approaches, due to fundamental differences in their identity integration
paradigms. To bridge this gap, we propose IDGuardian--the first generalizable and model-agnostic
identity protection framework capable of defending against both training-based and training-free
personalization methods. IDGuardian abstracts the personalization process into two critical stages:
identity extraction and identity injection. It then introduces crafted adversarial perturbations to
simultaneously disrupt both stages. Specifically, it degrades the identity features extracted by
external encoders and establishes an adversarial conceptual bridge that misdirects the generative
trajectory away from the target identity. Extensive experiments show that IDGuardian effectively
protects identity across various personalization pipelines and model architectures, while remaining
robust to post-processing, adaptive attacks, and cross-dataset generalization.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/personalized-image-generation|Personalized Image Generation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/virtual-try-on|Virtual Try-On]]

## Source note

- [[sources/1369 - No Way To Steal My Face - Proactive Defense Against Identity-Preserving Personalized Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xiong, Lizhi, Li, Jun, Li, Ziqiang, Jiang, Weiwei, Fu, Zhangjie

