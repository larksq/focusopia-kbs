---
doc_type: source
venue: CVPR 2026
paper_index: 3452
---

# 3452. SpotEdit: Selective Region Editing in Diffusion Transformers

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qin_SpotEdit_Selective_Region_Editing_in_Diffusion_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qin_SpotEdit_Selective_Region_Editing_in_Diffusion_Transformers_CVPR_2026_paper.pdf
- Authors: Qin, Zhibin, Tan, Zhenxiong, Wang, Zeqing, Liu, Songhua, Wang, Xinchao
- Local PDF: not downloaded

## Linked summary

- [[summaries/3452 - SpotEdit - Selective Region Editing in Diffusion Transformers]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Abstract

Diffusion Transformer (DiT)-based models have significantly advanced image editing by encoding
conditional images and integrating them into transformer layers. However, most edits involve
modifying only small regions, while current methods uniformly process and denoise all tokens at
every timestep, causing redundant computation and potentially degrading unchanged areas. This raises
a fundamental question: Is it truly necessary to regenerate every region during editing? To address
this, we propose SpotEdit, a training-free diffusion editing framework that selectively updates only
the modified regions. SpotEdit comprises two key components: SpotSelector identifies stable regions
via perceptual similarity and skips their computation by reusing conditional image features;
SpotFusion adaptively blends these features with edited tokens through a dynamic fusion mechanism,
preserving contextual coherence and editing quality. By reducing unnecessary computation and
maintaining high fidelity in unmodified areas, SpotEdit achieves efficient and precise image
editing.

