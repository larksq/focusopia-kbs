---
doc_type: short
full_text: sources/1612 - NimbusGS - Unified 3D Scene Reconstruction under Hybrid Weather.md
---

# 1612. NimbusGS: Unified 3D Scene Reconstruction under Hybrid Weather

**Source type:** CVPR 2026 accepted paper
**Paper title:** NimbusGS: Unified 3D Scene Reconstruction under Hybrid Weather
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_NimbusGS_Unified_3D_Scene_Reconstruction_under_Hybrid_Weather_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_NimbusGS_Unified_3D_Scene_Reconstruction_under_Hybrid_Weather_CVPR_2026_paper.pdf

## Abstract-backed summary

We present NimbusGS, a unified framework for reconstructing high-quality 3D scenes from degraded
multi-view inputs captured under diverse and mixed adverse weather conditions. Unlike existing
methods that target specific weather types, NimbusGS addresses the broader challenge of
generalization by modeling the dual nature of weather: a continuous, view-consistent medium that
attenuates light, and dynamic, view-dependent particles that cause scattering and occlusion. To
capture this structure, we decompose degradations into a global transmission field and per-view
particulate residuals. The transmission field represents static atmospheric effects shared across
views, while the residuals model transient disturbances unique to each input. To enable stable
geometry learning under severe visibility degradation, we introduce a geometry-guided gradient
scaling mechanism that mitigates gradient imbalance during the self-supervised optimization of 3D
Gaussian representations. This physically grounded formulation allows NimbusGS to disentangle
complex degradations while preserving scene structure, yielding superior geometry reconstruction and
outperforming task-specific methods across diverse and challenging weather conditions.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/1612 - NimbusGS - Unified 3D Scene Reconstruction under Hybrid Weather]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Yanying, Li, Jinyang, He, Shengfeng, Xu, Yangyang, Dong, Junyu, Du, Yong

