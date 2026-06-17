---
doc_type: source
venue: CVPR 2026
paper_index: 923
---

# 0923. DiP: Taming Diffusion Models in Pixel Space

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_DiP_Taming_Diffusion_Models_in_Pixel_Space_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_DiP_Taming_Diffusion_Models_in_Pixel_Space_CVPR_2026_paper.pdf
- Authors: Chen, Zhennan, Zhu, Junwei, Chen, Xu, Zhang, Jiangning, Hu, Xiaobin, Zhao, Hanzhen, Wang, Chengjie, Yang, Jian, Tai, Ying
- Local PDF: not downloaded

## Linked summary

- [[summaries/0923 - DiP - Taming Diffusion Models in Pixel Space]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

Diffusion models face a fundamental trade-off between generation quality and computational
efficiency. Latent Diffusion Models (LDMs) offer an efficient solution but suffer from potential
information loss and non-end-to-end training. In contrast, existing pixel space models bypass VAEs
but are computationally prohibitive for high-resolution synthesis. To resolve this dilemma, we
propose DiP, an efficient pixel space diffusion framework. DiP decouples generation into a global
and a local stage: a Diffusion Transformer (DiT) backbone operates on large patches for efficient
global structure construction, while a co-trained lightweight Patch Detailer Head leverages
contextual features to restore fine-grained local details. This synergistic design achieves
computational efficiency comparable to LDMs without relying on a VAE. DiP is accomplished with up to
10xfaster inference speeds than previous method while increasing the total number of parameters by
only 0.3%, and achieves an 1.79 FID score on ImageNet 256x256.

