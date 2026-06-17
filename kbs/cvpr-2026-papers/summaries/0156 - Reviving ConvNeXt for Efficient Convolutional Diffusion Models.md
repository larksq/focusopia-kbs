---
doc_type: short
full_text: sources/0156 - Reviving ConvNeXt for Efficient Convolutional Diffusion Models.md
---

# 0156. Reviving ConvNeXt for Efficient Convolutional Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Reviving ConvNeXt for Efficient Convolutional Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kwon_Reviving_ConvNeXt_for_Efficient_Convolutional_Diffusion_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kwon_Reviving_ConvNeXt_for_Efficient_Convolutional_Diffusion_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0156 - Reviving ConvNeXt for Efficient Convolutional Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kwon, Taesung, Bianchi, Lorenzo, Wittke, Lennart, Watine, Felix, Carrara, Fabio, Ye, Jong Chul, Weber, Romann, Azevedo, Vinicius

