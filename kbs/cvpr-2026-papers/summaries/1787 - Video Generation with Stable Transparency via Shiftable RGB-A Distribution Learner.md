---
doc_type: short
full_text: sources/1787 - Video Generation with Stable Transparency via Shiftable RGB-A Distribution Learner.md
---

# 1787. Video Generation with Stable Transparency via Shiftable RGB-A Distribution Learner

**Source type:** CVPR 2026 accepted paper
**Paper title:** Video Generation with Stable Transparency via Shiftable RGB-A Distribution Learner
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dong_Video_Generation_with_Stable_Transparency_via_Shiftable_RGB-A_Distribution_Learner_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dong_Video_Generation_with_Stable_Transparency_via_Shiftable_RGB-A_Distribution_Learner_CVPR_2026_paper.pdf

## Abstract-backed summary

Generating RGB-A videos, which include alpha channels for transparency, has wide applications.
However, current methods often suffer from low quality due to confusion between RGB and alpha. In
this paper, we address this problem by learning shiftable RGB-A distributions. We adjust both the
latent space and noise space, shifting the alpha distribution outward while preserving the RGB
distribution, thereby enabling stable transparency generation without compromising RGB quality.
Specifically, for the latent space, we propose a transparency-aware bidirectional diffusion loss
during VAE training, which shifts the RGB-A distribution according to likelihood. For the noise
space, we propose shifting the mean of diffusion noise sampling and applying a Gaussian ellipse mask
to provide transparency guidance and controllability. Additionally, we construct a high-quality
RGB-A video dataset. Compared to state-of-the-art methods, our model excels in visual quality,
naturalness, transparency rendering, inference convenience, and controllability. The released model
is available on our website: https://donghaotian123.github.io/Wan-Alpha/.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/layered-image-decomposition|Layered Image Decomposition]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1787 - Video Generation with Stable Transparency via Shiftable RGB-A Distribution Learner]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Dong, Haotian, Wang, Wenjing, Li, Chen, Lyu, Jing, Lin, Di

