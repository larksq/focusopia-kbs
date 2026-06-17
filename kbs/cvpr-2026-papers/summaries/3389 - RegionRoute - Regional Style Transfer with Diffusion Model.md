---
doc_type: short
full_text: sources/3389 - RegionRoute - Regional Style Transfer with Diffusion Model.md
---

# 3389. RegionRoute: Regional Style Transfer with Diffusion Model

**Source type:** CVPR 2026 accepted paper
**Paper title:** RegionRoute: Regional Style Transfer with Diffusion Model
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_RegionRoute_Regional_Style_Transfer_with_Diffusion_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_RegionRoute_Regional_Style_Transfer_with_Diffusion_Model_CVPR_2026_paper.pdf

## Abstract-backed summary

Precise spatial control in diffusion-based style transfer remains challenging. This challenge arises
because diffusion models treat style as a global feature and lack explicit spatial grounding of
style representations, making it difficult to restrict style application to specific objects or
regions. To our knowledge, existing diffusion models are unable to perform true localized style
transfer, typically relying on handcrafted masks or multi-stage post-processing that introduce
boundary artifacts and limit generalization. To address this, we propose an attention-supervised
diffusion framework that explicitly teaches the model where to apply a given style by aligning the
attention scores of style tokens with object masks during training. Two complementary objectives, a
Focus loss based on KL divergence and a Cover loss using binary cross-entropy, jointly encourage
accurate localization and dense coverage. A modular LoRA-MoE design further enables efficient and
scalable multi-style adaptation. To evaluate localized stylization, we introduce the Regional Style
Editing Score, which measures Regional Style Matching through CLIP-based similarity within the
target region and Identity Preservation via masked LPIPS and pixel-level consistency on unedited
areas. Experiments show that our method achieves mask-free, single-object style transfer at
inference, producing regionally accurate and visually coherent results that outperform existing
diffusion-based editing approaches.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/3389 - RegionRoute - Regional Style Transfer with Diffusion Model]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Bowen, Zuena, Jake, Bovik, Alan C., Kothandaraman, Divya

