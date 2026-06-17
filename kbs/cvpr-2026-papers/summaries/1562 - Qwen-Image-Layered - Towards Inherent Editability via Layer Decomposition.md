---
doc_type: short
full_text: sources/1562 - Qwen-Image-Layered - Towards Inherent Editability via Layer Decomposition.md
---

# 1562. Qwen-Image-Layered: Towards Inherent Editability via Layer Decomposition

**Source type:** CVPR 2026 accepted paper
**Paper title:** Qwen-Image-Layered: Towards Inherent Editability via Layer Decomposition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yin_Qwen-Image-Layered_Towards_Inherent_Editability_via_Layer_Decomposition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yin_Qwen-Image-Layered_Towards_Inherent_Editability_via_Layer_Decomposition_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent visual generative models often struggle with consistency during image editing due to the
entangled nature of raster images, where all visual content is fused into a single canvas. In
contrast, professional design tools employ layered representations, allowing isolated edits while
preserving consistency. Motivated by this, we propose Qwen-Image-Layered, an end-to-end diffusion
model that decomposes a single RGB image into multiple semantically disentangled RGBA layers,
enabling inherent editability, where each RGBA layer can be independently manipulated without
affecting other content. To support variable-length decomposition, we introduce three key
components: (1) an RGBA-VAE to unify the latent representations of RGB and RGBA images; (2) a
VLD-MMDiT (Variable Layers Decomposition MMDiT) architecture capable of decomposing a variable
number of image layers; and (3) a Multi-stage Training strategy to adapt a pretrained image
generation model into a multilayer image decomposer. Furthermore, to address the scarcity of
high-quality multilayer training images, we build a pipeline to extract and annotate multilayer
images from Photoshop documents (PSD). Experiments demonstrate that our method significantly
surpasses existing approaches in decomposition quality and establishes a new paradigm for consistent
image editing.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1562 - Qwen-Image-Layered - Towards Inherent Editability via Layer Decomposition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yin, Shengming, Zhang, Zekai, Tang, Zecheng, Gao, Kaiyuan, Xu, Xiao, Yan, Kun, Li, Jiahao, Chen, Yilei, Chen, Yuxiang, Shum, Heung-Yeung, Ni, Lionel M., Lin, Junyang, Wu, Chenfei

