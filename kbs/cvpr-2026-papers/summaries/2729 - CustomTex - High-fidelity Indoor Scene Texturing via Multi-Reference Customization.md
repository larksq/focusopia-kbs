---
doc_type: short
full_text: sources/2729 - CustomTex - High-fidelity Indoor Scene Texturing via Multi-Reference Customization.md
---

# 2729. CustomTex: High-fidelity Indoor Scene Texturing via Multi-Reference Customization

**Source type:** CVPR 2026 accepted paper
**Paper title:** CustomTex: High-fidelity Indoor Scene Texturing via Multi-Reference Customization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_CustomTex_High-fidelity_Indoor_Scene_Texturing_via_Multi-Reference_Customization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_CustomTex_High-fidelity_Indoor_Scene_Texturing_via_Multi-Reference_Customization_CVPR_2026_paper.pdf

## Abstract-backed summary

The creation of high-fidelity, customizable 3D indoor scene textures remains a significant
challenge. While text-driven methods offer flexibility, they lack the precision for fine-grained,
instance-level control, and often produce textures with insufficient quality, artifacts, and
baked-in shading. To overcome these limitations, we introduce CustomTex, a novel framework for
instance-level, high-fidelity scene texturing driven by reference images. CustomTex takes an
untextured 3D scene and a set of reference images specifying the desired appearance for each object
instance, and generates a unified, high-resolution texture map. The core of our method is a
dual-distillation approach that separates semantic control from pixel-level enhancement. We employ
semantic-level distillation, equipped with an instances cross attention, to ensure semantic
plausibility and "reference-instance" alignment, and pixel-level distillation to enforce high visual
fidelity. Both are unified within a Variational Score Distillation optimization framework.
Experiments demonstrate that CustomTex achieves precise instance-level consistency with reference
images and produces textures with superior sharpness, reduced artifacts, and minimal baked-in
shading compared to state-of-the-art methods. Our work establishes a more direct and user-friendly
path to high-quality, customizable 3D scene appearance editing.

## Key concepts

- [[concepts/material-reconstruction|Material Reconstruction]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2729 - CustomTex - High-fidelity Indoor Scene Texturing via Multi-Reference Customization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Weilin, Rao, Jiahao, Wang, Wenhao, Li, Xinyang, Cheng, Xuan, Cao, Liujuan

