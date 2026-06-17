---
doc_type: source
venue: CVPR 2026
paper_index: 2033
---

# 2033. HierEdit: Region-Aware Hierarchical Diffusion for Efficient High-Resolution Editing

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_HierEdit_Region-Aware_Hierarchical_Diffusion_for_Efficient_High-Resolution_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_HierEdit_Region-Aware_Hierarchical_Diffusion_for_Efficient_High-Resolution_Editing_CVPR_2026_paper.pdf
- Authors: Zhang, Yuyao, Huang-Menders, Alexander, Tai, Yu-Wing
- Local PDF: not downloaded

## Linked summary

- [[summaries/2033 - HierEdit - Region-Aware Hierarchical Diffusion for Efficient High-Resolution Editing]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/text-guided-image-editing|Text-Guided Image Editing]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Abstract

High-resolution image editing is essential for professional and creative applications, yet existing
multimodal diffusion-based editors remain computationally inefficient and constrained to relatively
low resolutions. Current approaches redundantly process the entire image canvas or rely on
large-scale high-resolution datasets, resulting in substantial training and inference costs. We
introduce **HierEdit**, a region-aware hierarchical diffusion framework designed for efficient and
scalable high-resolution image editing. Our method first performs edits on a low-resolution proxy
using an off-the-shelf editing model to generate a reference and to localize the modified regions. A
hierarchical local-window diffusion model (**Local-Window MMDiT**) that refines only edited regions
within the original high-resolution image, while reusing the unaltered regions as conditioning
inputs. The low-resolution proxy further provides structural guidance and intermediate denoising
supervision (**Inference Acceleration**) , ensuring consistent global semantics and stable
generation without the need for full-resolution attention computation. This targeted and
hierarchical design enables fast, high-fidelity editing of images up to 4K resolution without
requiring any specialized high-resolution training data. Extensive experiments demonstrate that
**HierEdit** achieves competitive visual quality on commodity-resolution datasets while
significantly accelerating inference and extending seamlessly to ultra-high-resolution 4K editing.

