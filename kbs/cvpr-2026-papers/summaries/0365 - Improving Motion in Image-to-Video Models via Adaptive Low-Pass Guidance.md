---
doc_type: short
full_text: sources/0365 - Improving Motion in Image-to-Video Models via Adaptive Low-Pass Guidance.md
---

# 0365. Improving Motion in Image-to-Video Models via Adaptive Low-Pass Guidance

**Source type:** CVPR 2026 accepted paper
**Paper title:** Improving Motion in Image-to-Video Models via Adaptive Low-Pass Guidance
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Choi_Improving_Motion_in_Image-to-Video_Models_via_Adaptive_Low-Pass_Guidance_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Choi_Improving_Motion_in_Image-to-Video_Models_via_Adaptive_Low-Pass_Guidance_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent text-to-video (T2V) models have demonstrated strong capabilities in producing high-quality,
dynamic videos. To improve the visual controllability, recent works have considered fine-tuning
pre-trained T2V models to support image-to-video (I2V) generation. However, such adaptation
frequently suppresses motion dynamics of generated outputs, resulting in more static videos compared
to their T2V counterparts. In this work, we analyze this phenomenon and identify that it stems from
the premature exposure to high-frequency details in the input image, which biases the sampling
process toward a shortcut trajectory that overfits to the static appearance of the reference image.
To address this, we propose adaptive low-pass guidance (ALG), a simple training-free fix to the I2V
model sampling procedure to generate more dynamic videos without compromising per-frame image
quality. Specifically, ALG adaptively modulates the frequency content of the conditioning image by
applying a low-pass filter at the early stage of denoising. Extensive experiments show ALG
significantly improves the temporal dynamics of generated videos, while preserving or even improving
image fidelity and text alignment. For instance, on the VBench test suite, ALG achieves a 33%
average improvement across models in dynamic degree while maintaining the original video quality.
For additional visualizations and source code, see the project page.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0365 - Improving Motion in Image-to-Video Models via Adaptive Low-Pass Guidance]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Choi, June Suk, Lee, Kyungmin, Yu, Sihyun, Choi, Yisol, Shin, Jinwoo, Lee, Kimin

