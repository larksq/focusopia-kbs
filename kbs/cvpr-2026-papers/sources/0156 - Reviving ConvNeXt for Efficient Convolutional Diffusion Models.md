---
doc_type: source
venue: CVPR 2026
paper_index: 156
---

# 0156. Reviving ConvNeXt for Efficient Convolutional Diffusion Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kwon_Reviving_ConvNeXt_for_Efficient_Convolutional_Diffusion_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kwon_Reviving_ConvNeXt_for_Efficient_Convolutional_Diffusion_Models_CVPR_2026_paper.pdf
- Authors: Kwon, Taesung, Bianchi, Lorenzo, Wittke, Lennart, Watine, Felix, Carrara, Fabio, Ye, Jong Chul, Weber, Romann, Azevedo, Vinicius
- Local PDF: not downloaded

## Linked summary

- [[summaries/0156 - Reviving ConvNeXt for Efficient Convolutional Diffusion Models]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

Recent diffusion models increasingly favor Transformer backbones, motivated by the remarkable
scalability of fully attentional architectures. Yet the locality bias, parameter efficiency, and
hardware friendliness--the attributes that established ConvNets as the efficient vision
backbone--have seen limited exploration in modern generative modeling. Here we introduce the fully
convolutional diffusion model (FCDM), a model having a backbone similar to ConvNeXt, but designed
for conditional diffusion modeling. We find that using only 50% of the FLOPs of DiT-XL/2, FCDM-XL
achieves competitive performance with 7x and 7.5x fewer training steps at 256x256 and 512x512
resolutions, respectively. Remarkably, FCDM-XL can be trained on a 4-GPU system, highlighting the
exceptional training efficiency of our architecture. Our results demonstrate that modern
convolutional designs provide a competitive and highly efficient alternative for scaling diffusion
models, reviving ConvNeXt as a simple yet powerful building block for efficient generative modeling.

