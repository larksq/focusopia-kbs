---
doc_type: short
full_text: sources/3715 - Distributed Image Compression with Multimodal Side Information at Extremely Low Bitrates.md
---

# 3715. Distributed Image Compression with Multimodal Side Information at Extremely Low Bitrates

**Source type:** CVPR 2026 accepted paper
**Paper title:** Distributed Image Compression with Multimodal Side Information at Extremely Low Bitrates
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_Distributed_Image_Compression_with_Multimodal_Side_Information_at_Extremely_Low_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_Distributed_Image_Compression_with_Multimodal_Side_Information_at_Extremely_Low_CVPR_2026_paper.pdf

## Abstract-backed summary

Distributed Image Compression (DIC) is crucial for multi-view transmission, especially when
operating at extremely low bitrates (< 0.1 bpp). Its core challenge is effectively utilizing side
information to achieve high-quality reconstruction under strict bitrate budgets. However, existing
DIC approaches struggle to exploit global context and object-level details from side information,
leading to local blurring and the loss of fine details in the reconstruction. To address these
limitations, we propose a Multimodal DIC framework (MDIC), which, for the first time, leverages side
information in a multimodal manner into the DIC paradigm, effectively preserving fine-grained local
details and enhancing global perceptual quality in reconstructed images. Specifically, we introduce
a text-to-image diffusion-based decoder conditioned on textual side information extracted from
correlated images to capture shared global semantics. Moreover, we design a feature-mask generator,
supervised by a multimodal fine-grained alignment task, to strengthen the exploitation of visual
side information. The generated mask serves two purposes: first, it guides the extraction of
fine-grained details from losslessly transmitted side information to preserve the semantic
consistency of reconstructed details; second, it regulates the extraction of clustered feature
representations from the quantized VQ-VAE embeddings, compensating for category information lost
under the extreme compression of the primary image. Extensive experiments on the widely used KITTI
Stereo and Cityscapes datasets demonstrate that MDIC achieves state-of-the-art perceptual quality at
extremely low bitrates.

## Key concepts

- [[concepts/image-compression|Image Compression]]
- [[concepts/learned-image-compression|Learned Image Compression]]
- [[concepts/neural-compression|Neural Compression]]
- [[concepts/token-compression|Token Compression]]

## Source note

- [[sources/3715 - Distributed Image Compression with Multimodal Side Information at Extremely Low Bitrates]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Guojun, Zhang, Mingyang, Xiang, Jianwen, Tan, Cheng, Yang, Yanchao, Zhou, Junwei

