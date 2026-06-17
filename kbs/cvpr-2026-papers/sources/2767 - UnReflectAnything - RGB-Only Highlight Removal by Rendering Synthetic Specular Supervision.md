---
doc_type: source
venue: CVPR 2026
paper_index: 2767
---

# 2767. UnReflectAnything: RGB-Only Highlight Removal by Rendering Synthetic Specular Supervision

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Rota_UnReflectAnything_RGB-Only_Highlight_Removal_by_Rendering_Synthetic_Specular_Supervision_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Rota_UnReflectAnything_RGB-Only_Highlight_Removal_by_Rendering_Synthetic_Specular_Supervision_CVPR_2026_paper.pdf
- Authors: Rota, Alberto, Kiray, Mert, Karaoglu, Mert Asim, Ruhkamp, Patrick, De Momi, Elena, Navab, Nassir, Busam, Benjamin
- Local PDF: not downloaded

## Linked summary

- [[summaries/2767 - UnReflectAnything - RGB-Only Highlight Removal by Rendering Synthetic Specular Supervision]]

## Concepts

- [[concepts/novel-view-synthesis|Novel View Synthesis]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]

## Abstract

Specular highlights distort appearance, obscure texture, and hinder geometric reasoning in both
natural and surgical imagery. We present UnReflectAnything, an RGB-only framework that removes
highlights from a single image by predicting a highlight map together with a reflection-free diffuse
reconstruction. The model uses a frozen vision transformer encoder to extract multi-scale features,
a lightweight head to localize specular regions, and a token-level inpainting module that restores
corrupted feature patches before producing the final diffuse image. To overcome the lack of paired
supervision, we introduce a Virtual Highlight Synthesis pipeline that renders physically plausible
specularities using monocular geometry, Fresnel-aware shading, and randomized lighting which enables
training on arbitrary RGB images with correct geometric structure. UnReflectAnything generalizes
across natural and surgical domains where non-Lambertian surfaces and non-uniform lighting create
severe highlights and it achieves competitive performance with state-of-the-art results on several
benchmarks. Project Page: alberto-rota.github.io/UnReflectAnything

