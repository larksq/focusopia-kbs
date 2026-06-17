---
doc_type: source
venue: CVPR 2026
paper_index: 3162
---

# 3162. Seeing Through Touch: Tactile-Driven Visual Localization of Material Regions

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_Seeing_Through_Touch_Tactile-Driven_Visual_Localization_of_Material_Regions_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_Seeing_Through_Touch_Tactile-Driven_Visual_Localization_of_Material_Regions_CVPR_2026_paper.pdf
- Authors: Kim, Seongyu, Lee, Seungwoo, Ryu, Hyeonggon, Chung, Joon Son, Senocak, Arda
- Local PDF: not downloaded

## Linked summary

- [[summaries/3162 - Seeing Through Touch - Tactile-Driven Visual Localization of Material Regions]]

## Concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/visual-grounding|Visual Grounding]]
- [[concepts/visual-localization|Visual Localization]]

## Abstract

We address the problem of tactile localization, where the goal is to identify image regions that
share the same material properties as a tactile input. Existing visuo-tactile methods rely on global
alignment and thus fail to capture the fine-grained local correspondences required for this task.
The challenge is amplified by existing datasets, which predominantly contain close-up, low-diversity
images. We propose a model that learns local visuo-tactile alignment via dense cross-modal feature
interactions, producing tactile saliency maps for touch-conditioned material segmentation. To
overcome dataset constraints, we introduce: (i) in-the-wild multi-material scene images that expand
visual diversity, and (ii) a material-diversity pairing strategy that aligns each tactile sample
with visually varied yet tactilely consistent images, improving contextual localization and
robustness to weak signals. We also construct two new tactile-grounded material segmentation
datasets for quantitative evaluation. Experiments on both new and existing benchmarks show that our
approach substantially outperforms prior visuo-tactile methods in tactile localization.

