---
doc_type: short
full_text: sources/1415 - Depth Any Panoramas - A Foundation Model for Panoramic Depth Estimation.md
---

# 1415. Depth Any Panoramas: A Foundation Model for Panoramic Depth Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Depth Any Panoramas: A Foundation Model for Panoramic Depth Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lin_Depth_Any_Panoramas_A_Foundation_Model_for_Panoramic_Depth_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_Depth_Any_Panoramas_A_Foundation_Model_for_Panoramic_Depth_Estimation_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/metric-depth-estimation|Metric Depth Estimation]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Source note

- [[sources/1415 - Depth Any Panoramas - A Foundation Model for Panoramic Depth Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lin, Xin, Song, Meixi, Zhang, Dizhe, Lu, Wenxuan, Li, Haodong, Du, Bo, Yang, Ming-Hsuan, Nguyen, Truong, Qi, Lu

