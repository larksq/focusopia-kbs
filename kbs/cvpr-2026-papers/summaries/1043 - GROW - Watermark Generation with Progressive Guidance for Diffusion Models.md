---
doc_type: short
full_text: sources/1043 - GROW - Watermark Generation with Progressive Guidance for Diffusion Models.md
---

# 1043. GROW: Watermark Generation with Progressive Guidance for Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** GROW: Watermark Generation with Progressive Guidance for Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Luo_GROW_Watermark_Generation_with_Progressive_Guidance_for_Diffusion_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Luo_GROW_Watermark_Generation_with_Progressive_Guidance_for_Diffusion_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Digital watermarking is a cornerstone for copyright protection. With the rapid advancement of
generative models like diffusion models, in-generation and training-free watermarking techniques
have garnered more attention for their endogeneity and convenience. These methods typically embed a
watermark into the initial noise, where watermark extraction relies on Denoising Diffusion Implicit
Models (DDIM) inversion. However, the computationally intensive extraction process severely hinders
their path toward practical deployment. To overcome this critical bottleneck, we propose GROW, a
novel training-free paradigm that reframes watermarking from a one-shot "embedding" to a progressive
"growth". By progressively guiding using frequency-domain gradients, GROW naturally weaves the
watermark into the image, which enables inversion-free extraction. Comprehensive experiments on
multiple datasets show that GROW not only achieves superior robustness and imperceptibility but also
offers a detection speed nearly 100x faster than inversion-based techniques. The code will be made
publicly available.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/digital-watermarking|Digital Watermarking]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1043 - GROW - Watermark Generation with Progressive Guidance for Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Luo, Pengcheng, Jia, Zexi, Zhong, Yijia, Zhang, Jinchao, Zhou, Jie

