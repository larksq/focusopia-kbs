---
doc_type: source
venue: CVPR 2026
paper_index: 2319
---

# 2319. Differentiable Stroke Planning with Dual Parameterization for Efficient and High-Fidelity Painting Creation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Differentiable_Stroke_Planning_with_Dual_Parameterization_for_Efficient_and_High-Fidelity_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Differentiable_Stroke_Planning_with_Dual_Parameterization_for_Efficient_and_High-Fidelity_CVPR_2026_paper.pdf
- Authors: Liu, Jinfan, Zhang, Wuze, Hu, Zhangli, Zhao, Zhehan, Chen, Ye, Ni, Bingbing
- Local PDF: not downloaded

## Linked summary

- [[summaries/2319 - Differentiable Stroke Planning with Dual Parameterization for Efficient and High-Fidelity Painting Creation]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]

## Abstract

In stroke-based rendering, search methods often get trapped in local minima due to discrete stroke
placement, while differentiable optimizers lack structural awareness and produce unstructured
layouts. To bridge this gap, we propose a dual representation that couples discrete polylines with
continuous Bezier control points via a bidirectional mapping mechanism. This enables collaborative
optimization: local gradients refine global stroke structures, while content-aware stroke proposals
help escape poor local optima. Our representation further supports Gaussian-splatting-inspired
initialization, enabling highly parallel stroke optimization across the image. Experiments show that
our approach reduces the number of strokes by 30-50%, achieves more structurally coherent layouts,
and improves reconstruction quality, while cutting optimization time by 30-40% compared to existing
differentiable vectorization methods.

