---
doc_type: source
venue: CVPR 2026
paper_index: 1239
---

# 1239. Back to Point: Exploring Point-Language Models for Zero-Shot 3D Anomaly Detection

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Back_to_Point_Exploring_Point-Language_Models_for_Zero-Shot_3D_Anomaly_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Back_to_Point_Exploring_Point-Language_Models_for_Zero-Shot_3D_Anomaly_CVPR_2026_paper.pdf
- Authors: Li, Kaiqiang, Li, Gang, Zhou, Mingle, Li, Min, Han, Delong, Wan, Jin
- Local PDF: not downloaded

## Linked summary

- [[summaries/1239 - Back to Point - Exploring Point-Language Models for Zero-Shot 3D Anomaly Detection]]

## Concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Abstract

Zero-shot (ZS) 3D anomaly detection is crucial for reliable industrial inspection, as it enables
detecting and localizing defects without requiring any target-category training data. Existing
approaches render 3D point clouds into 2D images and leverage pre-trained Vision-Language Models
(VLMs) for anomaly detection. However, such strategies inevitably discard geometric details and
exhibit limited sensitivity to local anomalies. In this paper, we revisit intrinsic 3D
representations and explore the potential of pre-trained Point-Language Models (PLMs) for ZS 3D
anomaly detection. We propose BTP (Back To Point), a novel framework that effectively aligns 3D
point cloud and textual embeddings. Specifically, BTP aligns multi-granularity patch features with
textual representations for localized anomaly detection, while incorporating geometric descriptors
to enhance sensitivity to structural anomalies. Furthermore, we introduce a joint representation
learning strategy that leverages auxiliary point cloud data to improve robustness and enrich anomaly
semantics. Extensive experiments on Real3D-AD and Anomaly-ShapeNet demonstrate that BTP achieves
superior performance in ZS 3D anomaly detection.

