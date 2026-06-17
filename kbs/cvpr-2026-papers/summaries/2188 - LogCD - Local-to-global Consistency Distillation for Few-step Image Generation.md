---
doc_type: short
full_text: sources/2188 - LogCD - Local-to-global Consistency Distillation for Few-step Image Generation.md
---

# 2188. LogCD: Local-to-global Consistency Distillation for Few-step Image Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** LogCD: Local-to-global Consistency Distillation for Few-step Image Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xie_LogCD_Local-to-global_Consistency_Distillation_for_Few-step_Image_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xie_LogCD_Local-to-global_Consistency_Distillation_for_Few-step_Image_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Distilling latent diffusion models (LDMs)/rectified flow models (RFMs) into ones that are fast to
sample from conditions is attracting huge interest. However, the majority of existing methods either
need significant training resources or lead to quality degradation, especially in text-image
alignment. To address these challenges, we propose Local-to-global Consistency Distillation (LogCD)
to accelerate LDMs/RFMs via two-stage distillation. LogCD first performs local consistency
distillation and then executes global consistency distillation to ensure the consistency along
inference path. Besides, Latent Learned Perceptual Image Patch Similarity model is exploited to
enhance perceptual consistency. Notably, LogCD exhibits high flexibility, allowing a single unified
model to operate with 2 to 4 sampling steps. The model's performance improves seamlessly as the
number of steps increases within this range. With only 70 A100 GPU hours, LogCD accelerates SDXL to
achieve a 33.5 CLIP score with just 3 sampling steps, surpassing state-of-the-art accelerated models
using even more steps.

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2188 - LogCD - Local-to-global Consistency Distillation for Few-step Image Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xie, Qingsong, Liao, Zhenyi, Chen, Chen, Deng, Zhijie, Lu, Haonan

