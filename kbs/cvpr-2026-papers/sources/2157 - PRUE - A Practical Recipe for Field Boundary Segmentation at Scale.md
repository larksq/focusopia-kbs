---
doc_type: source
venue: CVPR 2026
paper_index: 2157
---

# 2157. PRUE: A Practical Recipe for Field Boundary Segmentation at Scale

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Muhawenayo_PRUE_A_Practical_Recipe_for_Field_Boundary_Segmentation_at_Scale_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Muhawenayo_PRUE_A_Practical_Recipe_for_Field_Boundary_Segmentation_at_Scale_CVPR_2026_paper.pdf
- Authors: Muhawenayo, Gedeon, Robinson, Caleb, Khanal, Subash, Fang, Zhanpei, Corley, Isaac, Wollam, Alexander, Gao, Tianyi, Strnad, Leonard, Avery, Ryan, Estes, Lyndon, Tárano, Ana, Jacobs, Nathan, Kerner, Hannah
- Local PDF: not downloaded

## Linked summary

- [[summaries/2157 - PRUE - A Practical Recipe for Field Boundary Segmentation at Scale]]

## Concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/multimodal-remote-sensing|Multimodal Remote Sensing]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Abstract

Large-scale maps of field boundaries are essential for agricultural monitoring tasks. Existing deep
learning approaches for satellite-based field mapping are sensitive to illumination, spatial scale,
and changes in geographic location. We conduct the first systematic evaluation of segmentation and
geospatial foundation models (GFMs) for global field boundary delineation using the Fields of The
World (FTW) benchmark. We evaluate 18 models under unified experimental settings, showing that a
U-Net semantic segmentation model outperforms instance-based and GFM alternatives on a suite of
performance and deployment metrics. We propose a new segmentation approach that combines a U-Net
backbone, composite loss functions, and targeted data augmentations to enhance performance and
robustness under real-world conditions. Our model achieves a 76% IoU and 47% object-F1 on FTW, an
increase of 6% and 9% over the previous baseline. Our approach provides a practical framework for
reliable, scalable, and reproducible field boundary delineation across model design, training, and
inference. We release all models and model-derived field boundary datasets for five countries.

