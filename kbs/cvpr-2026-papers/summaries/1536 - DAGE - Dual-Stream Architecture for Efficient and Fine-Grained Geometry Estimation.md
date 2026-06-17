---
doc_type: short
full_text: sources/1536 - DAGE - Dual-Stream Architecture for Efficient and Fine-Grained Geometry Estimation.md
---

# 1536. DAGE: Dual-Stream Architecture for Efficient and Fine-Grained Geometry Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** DAGE: Dual-Stream Architecture for Efficient and Fine-Grained Geometry Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ngo_DAGE_Dual-Stream_Architecture_for_Efficient_and_Fine-Grained_Geometry_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ngo_DAGE_Dual-Stream_Architecture_for_Efficient_and_Fine-Grained_Geometry_Estimation_CVPR_2026_paper.pdf

## Abstract-backed summary

Estimating accurate, view-consistent geometry and camera poses from uncalibrated multi-view/video
inputs remains challenging--especially at high spatial resolutions and over long sequences. We
present DAGE, a dual-stream transformer whose main novelty is to disentangle global coherence from
fine detail. A low-resolution stream operates on aggressively downsampled frames with alternating
frame/global attention to build a view-consistent representation and estimate cameras efficiently,
while a high-resolution stream processes the original images per-frame to preserve sharp boundaries
and small structures. A lightweight adapter fuses these streams via cross-attention, injecting
global context without disturbing the pretrained single-frame pathway. This design scales resolution
and clip length independently, supports inputs up to 2K, and maintains practical inference cost.
DAGE delivers sharp depth/pointmaps, strong cross-view consistency, and accurate poses, establishing
new state-of-the-art results for video geometry estimation and multi-view reconstruction.

## Key concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]

## Source note

- [[sources/1536 - DAGE - Dual-Stream Architecture for Efficient and Fine-Grained Geometry Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ngo, Tuan Duc, Huang, Jiahui, Oh, Seoung Wug, Blackburn-Matzen, Kevin, Kalogerakis, Evangelos, Gan, Chuang, Lee, Joon-Young

