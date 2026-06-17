---
doc_type: source
venue: CVPR 2026
paper_index: 2167
---

# 2167. UniDAC: Universal Metric Depth Estimation for Any Camera

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ganesan_UniDAC_Universal_Metric_Depth_Estimation_for_Any_Camera_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ganesan_UniDAC_Universal_Metric_Depth_Estimation_for_Any_Camera_CVPR_2026_paper.pdf
- Authors: Ganesan, Girish Chandar, Guo, Yuliang, Ren, Liu, Liu, Xiaoming
- Local PDF: not downloaded

## Linked summary

- [[summaries/2167 - UniDAC - Universal Metric Depth Estimation for Any Camera]]

## Concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/metric-depth-estimation|Metric Depth Estimation]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Abstract

Monocular metric depth estimation (MMDE) is a core challenge in computer vision, playing a pivotal
role in real-world applications that demand accurate spatial understanding. Although prior works
have shown promising zero-shot performance in MMDE, they often struggle with generalization across
diverse camera types, such as fisheye and 360^\circ cameras. Recent advances have addressed this
through unified camera representations or canonical representation spaces, but they require either
including large FoV camera data during training or separately trained models for different domains.
We propose UniDAC, an MMDE framework that presents universal robustness in all domains and
generalizes across diverse cameras using a single model. We achieve this by decoupling metric depth
estimation into relative depth prediction and spatially varying scale estimation, enabling robust
performance across different domains. We propose a lightweight Depth-Guided Scale Estimation module
that upsamples a coarse scale map to high resolution using the relative depth map as guidance to
account for local scale variations. Furthermore, we introduce RoPE-\phi, a distortion-aware
positional embedding that respects the spatial warping in Equi-Rectangular Projections (ERP) via
latitude-aware weighting. UniDAC achieves state of the art (SoTA) in cross-camera generalization by
consistently outperforming prior methods across all datasets.

