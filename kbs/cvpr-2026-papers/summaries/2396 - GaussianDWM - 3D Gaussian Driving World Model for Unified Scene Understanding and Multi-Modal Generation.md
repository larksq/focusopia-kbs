---
doc_type: short
full_text: sources/2396 - GaussianDWM - 3D Gaussian Driving World Model for Unified Scene Understanding and Multi-Modal Generation.md
---

# 2396. GaussianDWM: 3D Gaussian Driving World Model for Unified Scene Understanding and Multi-Modal Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** GaussianDWM: 3D Gaussian Driving World Model for Unified Scene Understanding and Multi-Modal Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Deng_GaussianDWM_3D_Gaussian_Driving_World_Model_for_Unified_Scene_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Deng_GaussianDWM_3D_Gaussian_Driving_World_Model_for_Unified_Scene_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Driving World Models (DWMs) have been developing rapidly with the advances of generative models.
However, existing DWMs lack 3D scene understanding capabilities and can only generate content
conditioned on input data, without the ability to interpret or reason about the driving environment.
Moreover, current approaches represent 3D spatial information with point cloud or BEV features do
not accurately align textual information with the underlying 3D scene. To address these limitations,
we propose a novel unified DWM framework based on 3D Gaussian scene representation, which enables
both 3D scene understanding and multi-modal scene generation, while also enabling contextual
enrichment for understanding and generation tasks. Our approach directly aligns textual information
with the 3D scene by embedding rich linguistic features into each Gaussian primitive, thereby
achieving early modality alignment. In addition, we design a novel task-aware language-guided
sampling strategy that removes redundant 3D Gaussians and injects accurate and compact 3D tokens
into LLM. Furthermore, we design a dual-condition multi-modal generation model, where the
information captured by our vision-language model is leveraged as a high-level language condition in
combination with a low-level image condition, jointly guiding the multi-modal generation process. We
conduct comprehensive studies on the nuScenes, and NuInteract datasets to validate the effectiveness
of our framework. Our method achieves state-of-the-art performance. We will release the code
publicly on GitHub.

## Key concepts

- [[concepts/3d-scene-generation|3D Scene Generation]]
- [[concepts/driving-world-models|Driving World Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/2396 - GaussianDWM - 3D Gaussian Driving World Model for Unified Scene Understanding and Multi-Modal Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Deng, Tianchen, Chen, Xuefeng, Chen, Yi, Chen, Qu, Xu, Yuyao, Yang, Lijin, Xu, Le, Zhang, Yu, Zhang, Bo, Huang, Wuxiong, Wang, Hesheng

