---
doc_type: short
full_text: sources/1980 - Dynamic-eDiTor - Training-Free Text-Driven 4D Scene Editing with Multimodal Diffusion Transformer.md
---

# 1980. Dynamic-eDiTor: Training-Free Text-Driven 4D Scene Editing with Multimodal Diffusion Transformer

**Source type:** CVPR 2026 accepted paper
**Paper title:** Dynamic-eDiTor: Training-Free Text-Driven 4D Scene Editing with Multimodal Diffusion Transformer
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_Dynamic-eDiTor_Training-Free_Text-Driven_4D_Scene_Editing_with_Multimodal_Diffusion_Transformer_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_Dynamic-eDiTor_Training-Free_Text-Driven_4D_Scene_Editing_with_Multimodal_Diffusion_Transformer_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent progress in 4D representations, such as Dynamic NeRF and 4D Gaussian Splatting (4DGS), has
enabled dynamic 4D scene reconstruction. However, text-driven 4D scene editing remains
under-explored due to the challenge of ensuring both multi-view and temporal consistency across
space and time during editing.Existing studies rely on 2D diffusion models that edit frames
independently, often causing motion distortion, geometric drift, and incomplete editing. We
introduce Dynamic-eDiTor, a training-free text-driven 4D editing framework leveraging Multimodal
Diffusion Transformer (MM-DiT) and 4DGS. This mechanism consists of Spatio-Temporal Sub-Grid
Attention (STGA) for locally consistent cross-view and temporal fusion, and Context Token
Propagation (CTP) for global propagation via token inheritance and optical-flow-guided token
replacement. Together, these components allow Dynamic-eDiTor to perform seamless, globally
consistent multi-view video without additional training and directly optimize pre-trained source
4DGS.Extensive experiments on multi-view video dataset DyNeRF demonstrate that our method achieves
superior editing fidelity and both multi-view and temporal consistency prior approaches. Project
page for results and code: https://di-lee.github.io/dynamic-eDiTor

## Key concepts

- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]

## Source note

- [[sources/1980 - Dynamic-eDiTor - Training-Free Text-Driven 4D Scene Editing with Multimodal Diffusion Transformer]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Dong In, Doh, Hyungjun, Chi, Seunggeun, Duan, Runlin, Kim, Sangpil, Ramani, Karthik

