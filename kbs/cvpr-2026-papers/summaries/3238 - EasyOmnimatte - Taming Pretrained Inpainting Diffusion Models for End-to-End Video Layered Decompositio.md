---
doc_type: short
full_text: sources/3238 - EasyOmnimatte - Taming Pretrained Inpainting Diffusion Models for End-to-End Video Layered Decompositio.md
---

# 3238. EasyOmnimatte: Taming Pretrained Inpainting Diffusion Models for End-to-End Video Layered Decompositio

**Source type:** CVPR 2026 accepted paper
**Paper title:** EasyOmnimatte: Taming Pretrained Inpainting Diffusion Models for End-to-End Video Layered Decompositio
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hu_EasyOmnimatte_Taming_Pretrained_Inpainting_Diffusion_Models_for_End-to-End_Video_Layered_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hu_EasyOmnimatte_Taming_Pretrained_Inpainting_Diffusion_Models_for_End-to-End_Video_Layered_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing video omnimatte methods typically rely on slow, multi-stage, or inference-time optimization
pipelines that fail to fully exploit powerful generative priors, producing suboptimal
decompositions. Our key insight is that, if a video inpainting model can be finetuned to remove the
foreground-associated effects, then it must be inherently capable of perceiving these effects, and
hence can also be finetuned for the complementary task: foreground layer decomposition with
associated effects. However, although naively finetuning the inpainting model with LoRA applied to
all blocks can produce high-quality alpha mattes, it fails to capture associated effects. Our
systematic analysis reveals this arises because effect-related cues are primarily encoded in
specific DiT blocks and become suppressed when LoRA is applied across all blocks. To address this,
we introduce EasyOmnimatte, the first unified, end-to-end video omnimatte method. Concretely, we
finetune a pretrained video inpainting diffusion model to learn dual complementary experts while
keeping its original weights intact: an Effect Expert, where LoRA is applied only to
effect-sensitive DiT blocks to capture the coarse structure of the foreground and associated
effects, and a fully LoRA-finetuned Quality Expert learns to refine the alpha matte. During
sampling, Effect Expert is used for denoising at early, high-noise steps, while Quality Expert takes
over at later, low-noise steps. This design eliminates the need for two full diffusion passes,
significantly reducing computational cost without compromising output quality. Ablation studies
validate the effectiveness of this Dual-Expert strategy. Experiments demonstrate that EasyOmnimatte
sets a new state-of-the-art for video omnimatte and enables various downstream tasks, significantly
outperforming baselines in both quality and efficiency.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/text-guided-image-editing|Text-Guided Image Editing]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3238 - EasyOmnimatte - Taming Pretrained Inpainting Diffusion Models for End-to-End Video Layered Decompositio]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hu, Yihan, Chen, Xuelin, Cun, Xiaodong

