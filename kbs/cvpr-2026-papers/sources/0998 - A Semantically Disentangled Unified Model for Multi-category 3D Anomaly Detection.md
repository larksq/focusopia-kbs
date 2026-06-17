---
doc_type: source
venue: CVPR 2026
paper_index: 998
---

# 0998. A Semantically Disentangled Unified Model for Multi-category 3D Anomaly Detection

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_A_Semantically_Disentangled_Unified_Model_for_Multi-category_3D_Anomaly_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_A_Semantically_Disentangled_Unified_Model_for_Multi-category_3D_Anomaly_Detection_CVPR_2026_paper.pdf
- Authors: Kim, SuYeon, Lee, Wongyu, Cho, MyeongAh
- Local PDF: not downloaded

## Linked summary

- [[summaries/0998 - A Semantically Disentangled Unified Model for Multi-category 3D Anomaly Detection]]

## Concepts

- [[concepts/3d-large-multimodal-models|3D Large Multimodal Models]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Abstract

3D anomaly detection targets the detection and localization of defects in 3D point clouds trained
solely on normal data. While a unified model improves scalability by learning across multiple
categories, it often suffers from Inter-Category Entanglement (ICE)--where latent features from
different categories overlap, causing the model to adopt incorrect semantic priors during
reconstruction and ultimately yielding unreliable anomaly scores. To address this issue, we propose
the Semantically Disentangled Unified Model for 3D Anomaly Detection, which reconstructs features
conditioned on disentangled semantic representations. Our framework consists of three key
components: (i) Coarse-to-Fine Global Tokenization for forming instance-level semantic identity,
(ii) Category-Conditioned Contrastive Learning for disentangling category semantics, and (iii) a
Geometry-Guided Decoder for semantically consistent reconstruction. Extensive experiments on
Real3D-AD and Anomaly-ShapeNet demonstrate that our method achieves state-of-the-art for both
unified and category-specific models, improving object-level AUROC by 2.8% and 9.1%, respectively,
while enhancing the reliability of unified 3D anomaly detection.

