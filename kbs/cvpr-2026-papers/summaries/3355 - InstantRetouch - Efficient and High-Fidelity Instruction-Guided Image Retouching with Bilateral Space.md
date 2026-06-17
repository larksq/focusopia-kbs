---
doc_type: short
full_text: sources/3355 - InstantRetouch - Efficient and High-Fidelity Instruction-Guided Image Retouching with Bilateral Space.md
---

# 3355. InstantRetouch: Efficient and High-Fidelity Instruction-Guided Image Retouching with Bilateral Space

**Source type:** CVPR 2026 accepted paper
**Paper title:** InstantRetouch: Efficient and High-Fidelity Instruction-Guided Image Retouching with Bilateral Space
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_InstantRetouch_Efficient_and_High-Fidelity_Instruction-Guided_Image_Retouching_with_Bilateral_Space_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_InstantRetouch_Efficient_and_High-Fidelity_Instruction-Guided_Image_Retouching_with_Bilateral_Space_CVPR_2026_paper.pdf

## Abstract-backed summary

Language-guided photo retouching aims to adjust color and tone while preserving geometry and
texture. Recently, diffusion-based retouching shows a superior visual quality, but often struggles
with both fidelity issues due to its generative nature and efficiency because of its iterative
sampling process.In this work, we propose an efficient and fidelity-preserving retouching method
using bilateral space manipulation, which is both compact and content-decoupled. Specifically,
instead of directly editing pixels or image latents, our model predicts a low-resolution bilateral
grid of affine transforms, which are sliced using a learned guidance map and then applied to the
full-resolution image. This approach yields both high fidelity and improved efficiency.To retain
strong priors of a pretrained generative model, we distill a multi-step diffusion model into our
bilateral grid framework using Variational Score Distillation, complemented by a prompt alignment
loss to guide instruction-following behavior. Additionally, we introduce a new benchmark and
evaluate our method across multiple dimensions: fidelity, instruction following, and
efficiency.Compared to the latest retouch methods, like Gemini-2.5-Flash (Nano-Banana), our method
can avoid content drift, significantly improve latency, and generate visually pleasing edits, while
maintaining a high level of fidelity.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]

## Source note

- [[sources/3355 - InstantRetouch - Efficient and High-Fidelity Instruction-Guided Image Retouching with Bilateral Space]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Jiarui, Wang, Yujin, Li, Ruikang, Zhang, Fan, Yao, Mingde, Xue, Tianfan

