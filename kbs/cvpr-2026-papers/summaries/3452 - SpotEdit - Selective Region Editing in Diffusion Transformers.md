---
doc_type: short
full_text: sources/3452 - SpotEdit - Selective Region Editing in Diffusion Transformers.md
---

# 3452. SpotEdit: Selective Region Editing in Diffusion Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** SpotEdit: Selective Region Editing in Diffusion Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qin_SpotEdit_Selective_Region_Editing_in_Diffusion_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qin_SpotEdit_Selective_Region_Editing_in_Diffusion_Transformers_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/3452 - SpotEdit - Selective Region Editing in Diffusion Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qin, Zhibin, Tan, Zhenxiong, Wang, Zeqing, Liu, Songhua, Wang, Xinchao

