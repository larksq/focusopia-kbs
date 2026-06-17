---
doc_type: short
full_text: sources/2758 - MD2E - Modeling Depth-to-Edge Cues for Monocular Metric Depth Estimation.md
---

# 2758. MD2E: Modeling Depth-to-Edge Cues for Monocular Metric Depth Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** MD2E: Modeling Depth-to-Edge Cues for Monocular Metric Depth Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ning_MD2E_Modeling_Depth-to-Edge_Cues_for_Monocular_Metric_Depth_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ning_MD2E_Modeling_Depth-to-Edge_Cues_for_Monocular_Metric_Depth_Estimation_CVPR_2026_paper.pdf

## Abstract-backed summary

We study monocular metric depth estimation (MMDE) without camera intrinsics at training or
inference. When focal length and scene depth vary together, depth changes are difficult to perceive
in the image, yet the edge-frequency statistics exhibit systematic, scale-correlated shifts.
Building on this observation, we introduce a spectral quantile estimator (SQE) that analyzes the
Fourier spectrum of a predicted edge map and outputs a single score used as a proxy for metric
scale. Consequently, we propose MD2E, a method that models depth-to-edge cues by deriving edge
targets from depth annotations, calibrating metric scale using the spectral score, and using edge
predictions to regularize depth boundaries while producing metric depth. Across diverse cameras and
datasets, MD2E achieves state-of-the-art performance in MMDE in both zero-shot and fine-tuning
settings. The project page is available at https://2j472no.github.io/MD2E/.

## Key concepts

- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/metric-depth-estimation|Metric Depth Estimation]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Source note

- [[sources/2758 - MD2E - Modeling Depth-to-Edge Cues for Monocular Metric Depth Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ning, Chao, Shen, Minghe, Yokoya, Naoto

