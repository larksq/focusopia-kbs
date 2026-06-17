---
doc_type: short
full_text: sources/0664 - From Inpainting to Layer Decomposition - Repurposing Generative Inpainting Models for Image Layer Decomposition.md
---

# 0664. From Inpainting to Layer Decomposition: Repurposing Generative Inpainting Models for Image Layer Decomposition

**Source type:** CVPR 2026 accepted paper
**Paper title:** From Inpainting to Layer Decomposition: Repurposing Generative Inpainting Models for Image Layer Decomposition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_From_Inpainting_to_Layer_Decomposition_Repurposing_Generative_Inpainting_Models_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_From_Inpainting_to_Layer_Decomposition_Repurposing_Generative_Inpainting_Models_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Images can be viewed as layered compositions, foreground objects over background, with potential
occlusions. This layered representation enables independent editing of elements, offering greater
flexibility for content creation. Despite the progress in large generative models, decomposing a
single image into layers remains challenging due to limited methods and data. We observe a strong
connection between layer decomposition and in/outpainting tasks, and propose adapting a
diffusion-based inpainting model for layer decomposition using lightweight finetuning. To further
preserve detail in the latent space, we introduce a novel multi-modality context fusion module with
linear attention complexity. Our model is trained purely on a synthetic dataset constructed from
open-source assets and achieves superior performance in object removal and occlusion recovery,
unlocking new possibilities in downstream editing and creative applications.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/layered-image-decomposition|Layered Image Decomposition]]
- [[concepts/text-guided-image-editing|Text-Guided Image Editing]]

## Source note

- [[sources/0664 - From Inpainting to Layer Decomposition - Repurposing Generative Inpainting Models for Image Layer Decomposition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Jingxi, Zhang, Yixiao, Qian, Xiaoye, Li, Zongxia, Fermuller, Cornelia, Chen, Caren, Aloimonos, Yiannis

