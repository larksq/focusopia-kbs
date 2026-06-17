---
doc_type: source
venue: CVPR 2026
paper_index: 1415
---

# 1415. Depth Any Panoramas: A Foundation Model for Panoramic Depth Estimation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lin_Depth_Any_Panoramas_A_Foundation_Model_for_Panoramic_Depth_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_Depth_Any_Panoramas_A_Foundation_Model_for_Panoramic_Depth_Estimation_CVPR_2026_paper.pdf
- Authors: Lin, Xin, Song, Meixi, Zhang, Dizhe, Lu, Wenxuan, Li, Haodong, Du, Bo, Yang, Ming-Hsuan, Nguyen, Truong, Qi, Lu
- Local PDF: not downloaded

## Linked summary

- [[summaries/1415 - Depth Any Panoramas - A Foundation Model for Panoramic Depth Estimation]]

## Concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/metric-depth-estimation|Metric Depth Estimation]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Abstract

In this work, we present a panoramic metric depth foundation model that generalizes across diverse
scene distances. We explore a data-in-the-loop paradigm from the view of both data construction and
framework design. We collect a large-scale dataset by combining public datasets, high-quality
synthetic data from our UE5 simulator and text-to-image models, and real panoramic images from the
web. To reduce domain gaps between indoor/outdoor and synthetic/real data, we introduce a
three-stage pseudo-label curation pipeline to generate reliable ground truth for unlabeled images.
For the model, we adopt DINOv3-Large as the backbone for its strong pre-trained generalization, and
introduce a plug-and-play range mask head, sharpness-centric optimization, and geometry-centric
optimization to improve robustness to varying distances and enforce geometric consistency across
views. Experiments on multiple benchmarks (e.g., Stanford2D3D, Matterport3D, and Deep360)
demonstrate strong performance and zero-shot generalization, with particularly robust and stable
metric predictions in diverse real-world scenes. The project page can be found at:
https://insta360-research-team.github.io/DAP_website/

