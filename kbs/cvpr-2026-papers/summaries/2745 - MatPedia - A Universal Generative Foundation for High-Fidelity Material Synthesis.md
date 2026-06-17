---
doc_type: short
full_text: sources/2745 - MatPedia - A Universal Generative Foundation for High-Fidelity Material Synthesis.md
---

# 2745. MatPedia: A Universal Generative Foundation for High-Fidelity Material Synthesis

**Source type:** CVPR 2026 accepted paper
**Paper title:** MatPedia: A Universal Generative Foundation for High-Fidelity Material Synthesis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Luo_MatPedia_A_Universal_Generative_Foundation_for_High-Fidelity_Material_Synthesis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Luo_MatPedia_A_Universal_Generative_Foundation_for_High-Fidelity_Material_Synthesis_CVPR_2026_paper.pdf

## Abstract-backed summary

Physically-based rendering (PBR) materials are fundamental to photorealistic graphics, yet their
creation remains labor-intensive and requires specialized expertise. While generative models have
advanced material synthesis, existing methods lack a unified representation bridging natural image
appearance and PBR properties, leading to fragmented task-specific pipelines and inability to
leverage large-scale RGB image data. We present MatPedia, a foundation model built upon a novel
joint RGB-PBR representation that compactly encodes materials into two interdependent latents: one
for RGB appearance and one for the four PBR maps encoding complementary physical properties. By
formulating them as a 5-channel sequence and employing video diffusion architectures, MatPedia
naturally captures their correlations while transferring visual priors from RGB generation models.
This joint representation enables a unified framework handling multiple material
tasks--text-to-material generation, image-to-material generation, and intrinsic
decomposition--within a single architecture. Trained on MatHybrid-410K, a mixed corpus combining PBR
datasets with large-scale RGB images, MatPedia achieves native 1024x1024 synthesis that
substantially surpasses existing approaches in both quality and diversity.

## Key concepts

- [[concepts/material-generation|Material Generation]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/2745 - MatPedia - A Universal Generative Foundation for High-Fidelity Material Synthesis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Luo, Di, Yang, Shuhui, Yang, Mingxin, Lu, Jiawei, Tang, Yixuan, Han, Xintong, Chen, Zhuo, Wang, Beibei, Guo, Chunchao

