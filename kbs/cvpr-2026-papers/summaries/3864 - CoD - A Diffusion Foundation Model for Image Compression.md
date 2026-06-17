---
doc_type: short
full_text: sources/3864 - CoD - A Diffusion Foundation Model for Image Compression.md
---

# 3864. CoD: A Diffusion Foundation Model for Image Compression

**Source type:** CVPR 2026 accepted paper
**Paper title:** CoD: A Diffusion Foundation Model for Image Compression
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jia_CoD_A_Diffusion_Foundation_Model_for_Image_Compression_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jia_CoD_A_Diffusion_Foundation_Model_for_Image_Compression_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing diffusion codecs typically build on text-to-image diffusion foundation models like Stable
Diffusion.However, text conditioning is suboptimal from a compression perspective, hindering the
potential of downstream diffusion codecs, particularly at ultra-low bitrates.To address it, we
introduce CoD, the first Compression-oriented Diffusion foundation model, trained from scratch to
enable end-to-end optimization of both compression and generation. CoD is not a fixed codec but a
general foundation model designed for various diffusion-based codecs.It offers several advantages:
High compression efficiency, replacing Stable Diffusion with CoD in downstream codecs like DiffC
achieves SOTA results, especially at ultra-low bitrates (e.g., 0.0039 bpp); Low-cost and
reproducible training, 300x faster training than Stable Diffusion ( 20 vs. 6,250 A100 GPU days) on
entirely open image-only datasets; Providing new insights, e.g., We find pixel-space diffusion can
achieve VTM-level PSNR with high perceptual quality and can outperform GAN-based codecs using fewer
parameters.We hope CoD lays the foundation for future diffusion codec research. Codes are released
at https://github.com/microsoft/GenCodec/tree/main/CoD.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-compression|Image Compression]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/3864 - CoD - A Diffusion Foundation Model for Image Compression]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jia, Zhaoyang, Zheng, Zihan, Xue, Naifu, Li, Jiahao, Li, Bin, Guo, Zongyu, Zhang, Xiaoyi, Li, Houqiang, Lu, Yan

