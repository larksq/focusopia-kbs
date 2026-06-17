---
doc_type: short
full_text: sources/3656 - FlashPortrait - 6x Faster Infinite Portrait Animation with Adaptive Latent Prediction.md
---

# 3656. FlashPortrait: 6x Faster Infinite Portrait Animation with Adaptive Latent Prediction

**Source type:** CVPR 2026 accepted paper
**Paper title:** FlashPortrait: 6x Faster Infinite Portrait Animation with Adaptive Latent Prediction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tu_FlashPortrait_6x_Faster_Infinite_Portrait_Animation_with_Adaptive_Latent_Prediction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tu_FlashPortrait_6x_Faster_Infinite_Portrait_Animation_with_Adaptive_Latent_Prediction_CVPR_2026_paper.pdf

## Abstract-backed summary

Current diffusion-based acceleration methods for long-portrait animation struggle to ensure identity
(ID) consistency. This paper presents FlashPortrait, an end-to-end video diffusion transformer
capable of synthesizing ID-preserving, infinite-length videos while achieving up to 6xacceleration
in inference speed. In particular, FlashPortrait begins by computing the identity-agnostic facial
expression features with an off-the-shelf extractor. It then introduces a Normalized Facial
Expression Block to align facial features with diffusion latents by normalizing them with their
respective means and variances, thereby improving identity stability in facial modeling. During
inference, FlashPortrait adopts a dynamic sliding-window scheme with weighted blending in
overlapping areas, ensuring smooth transitions and ID consistency in long animations. In each
context window, based on the latent variation rate at particular timesteps and the derivative
magnitude ratio among diffusion layers, FlashPortrait utilizes higher-order latent derivatives at
the current timestep to directly predict latents at future timesteps, thereby skipping several
denoising steps and achieving 6xspeed acceleration. Experiments on benchmarks show the effectiveness
of FlashPortrait both qualitatively and quantitatively.

## Key concepts

- [[concepts/animatable-avatars|Animatable Avatars]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/talking-head-generation|Talking Head Generation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/3656 - FlashPortrait - 6x Faster Infinite Portrait Animation with Adaptive Latent Prediction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tu, Shuyuan, Pan, Yueming, Huang, Yinming, Han, Xintong, Xing, Zhen, Dai, Qi, Qiu, Kai, Luo, Chong, Wu, Zuxuan

