---
doc_type: short
full_text: sources/3532 - Degradation-Robust Fusion - An Efficient Degradation-Aware Diffusion Framework for Multimodal Image Fusion in Arbitrary Degradation Scenario.md
---

# 3532. Degradation-Robust Fusion: An Efficient Degradation-Aware Diffusion Framework for Multimodal Image Fusion in Arbitrary Degradation Scenarios

**Source type:** CVPR 2026 accepted paper
**Paper title:** Degradation-Robust Fusion: An Efficient Degradation-Aware Diffusion Framework for Multimodal Image Fusion in Arbitrary Degradation Scenarios
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shi_Degradation-Robust_Fusion_An_Efficient_Degradation-Aware_Diffusion_Framework_for_Multimodal_Image_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_Degradation-Robust_Fusion_An_Efficient_Degradation-Aware_Diffusion_Framework_for_Multimodal_Image_CVPR_2026_paper.pdf

## Abstract-backed summary

Complex degradations like noise, blur, and low resolution are typical challenges in real-world image
fusion tasks, limiting the performance and practicality of existing methods. End-to-end neural
network-based approaches are generally simple to design and highly efficient in inference, but their
black-box nature leads to limited interpretability. Diffusion-based methods alleviate this to some
extent by providing powerful generative priors and a more structured inference process. However,
they are trained to learn a single-domain target distribution, whereas fusion lacks natural fused
data and relies on modeling complementary information from multiple sources, making diffusion hard
to apply directly in practice. To address these challenges, this paper proposes an efficient
degradation-aware diffusion framework for image fusion under arbitrary degradation scenarios.
Specifically, instead of explicitly predicting noise as in conventional diffusion models, our method
performs implicit denoising by directly regressing the fused image, enabling flexible adaptation to
diverse fusion tasks under complex degradations with limited steps. Moreover, we design a joint
observation model correction mechanism that simultaneously imposes degradation and fusion
constraints during sampling to ensure high reconstruction accuracy. Experiments on diverse fusion
tasks and degradation configurations demonstrate the superiority of the proposed method under
complex degradation scenarios. Code: https://github.com/YShi-cool/DRFusion.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-fusion|Image Fusion]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3532 - Degradation-Robust Fusion - An Efficient Degradation-Aware Diffusion Framework for Multimodal Image Fusion in Arbitrary Degradation Scenario]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shi, Yu, Liu, Yu, Wu, Zhong-Cheng, Cheng, Juan, Li, Huafeng, Chen, Xun

