---
doc_type: short
full_text: sources/0266 - WaDi - Weight Direction-aware Distillation for One-step Image Synthesis.md
---

# 0266. WaDi: Weight Direction-aware Distillation for One-step Image Synthesis

**Source type:** CVPR 2026 accepted paper
**Paper title:** WaDi: Weight Direction-aware Distillation for One-step Image Synthesis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_WaDi_Weight_Direction-aware_Distillation_for_One-step_Image_Synthesis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_WaDi_Weight_Direction-aware_Distillation_for_One-step_Image_Synthesis_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite the impressive performance of diffusion models such as Stable Diffusion (SD) in image
generation, their slow inference limits practical deployment. Recent works accelerate inference by
distilling multi-step diffusion into one-step generators. To better understand the distillation
mechanism, we analyze U-Net/DiT weight changes between one-step students and their multi-step
teacher counterparts. Our analysis reveals that changes in weight direction significantly exceed
those in weight norm, highlighting it as the key factor during distillation. Motivated by this
insight, we propose the Low-rank Rotation of weight Direction (LoRaD), a parameter-efficient adapter
tailored to one-step diffusion distillation. LoRaD is designed to model these structured directional
changes using learnable low-rank rotation matrices. We further integrate LoRaD into Variational
Score Distillation (VSD), resulting in Weight Direction-aware Distillation (WaDi)--a novel one-step
distillation framework. WaDi achieves state-of-the-art FID scores on COCO 2014 and COCO 2017 while
using only approximately 10% of the trainable parameters of the U-Net/DiT. Furthermore, the
distilled one-step model demonstrates strong versatility and scalability, generalizing well to
various downstream tasks such as controllable generation, relation inversion, and high-resolution
synthesis.

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0266 - WaDi - Weight Direction-aware Distillation for One-step Image Synthesis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Lei, Cheng, Yang, Li, Senmao, Wu, Ge, Wang, Yaxing, Yang, Jian

